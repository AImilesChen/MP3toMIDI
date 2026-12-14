export interface Mp3CoverArt {
  mimeType: string;
  data: Uint8Array;
}

export interface Mp3Tags {
  title: string;
  artist: string;
  album: string;
  albumArtist: string;
  year: string;
  track: string;
  genre: string;
  comment: string;
  cover: Mp3CoverArt | null;
}

export interface ParsedMp3File {
  tags: Mp3Tags;
  hasId3v2: boolean;
  id3v2Version: string | null;
  hasId3v1: boolean;
  audioStartOffset: number;
  audioEndOffset: number;
  originalBytes: Uint8Array;
}

export const COMMON_GENRES: string[] = [
  "Pop",
  "Rock",
  "Hip-Hop",
  "Electronic",
  "Classical",
  "Jazz",
  "R&B",
  "Acoustic",
  "Lo-Fi",
  "Ambient",
  "Soundtrack",
  "Folk",
  "Country",
  "Metal",
  "Indie",
  "Piano",
  "Instrumental",
  "Podcast",
];

// Standard ID3v1 genre table (indices 0..79)
const ID3V1_GENRES: string[] = [
  "Blues", "Classic Rock", "Country", "Dance", "Disco", "Funk", "Grunge",
  "Hip-Hop", "Jazz", "Metal", "New Age", "Oldies", "Other", "Pop", "R&B",
  "Rap", "Reggae", "Rock", "Techno", "Industrial", "Alternative", "Ska",
  "Death Metal", "Pranks", "Soundtrack", "Euro-Techno", "Ambient", "Trip-Hop",
  "Vocal", "Jazz+Funk", "Fusion", "Trance", "Classical", "Instrumental", "Acid",
  "House", "Game", "Sound Clip", "Gospel", "Noise", "AlternRock", "Bass",
  "Soul", "Punk", "Space", "Meditative", "Instrumental Pop", "Instrumental Rock",
  "Ethnic", "Gothic", "Darkwave", "Techno-Industrial", "Electronic", "Pop-Folk",
  "Eurodance", "Dream", "Southern Rock", "Comedy", "Cult", "Gangsta", "Top 40",
  "Christian Rap", "Pop/Funk", "Jungle", "Native American", "Cabaret", "New Wave",
  "Psychedelic", "Rave", "Showtunes", "Trailer", "Lo-Fi", "Tribal", "Acid Punk",
  "Acid Jazz", "Polka", "Retro", "Musical", "Rock & Roll", "Hard Rock",
];

export function createEmptyTags(): Mp3Tags {
  return {
    title: "",
    artist: "",
    album: "",
    albumArtist: "",
    year: "",
    track: "",
    genre: "",
    comment: "",
    cover: null,
  };
}

function readSynchsafeInt(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] & 0x7f) << 21) |
    ((bytes[offset + 1] & 0x7f) << 14) |
    ((bytes[offset + 2] & 0x7f) << 7) |
    (bytes[offset + 3] & 0x7f)
  );
}

function writeSynchsafeInt(value: number): [number, number, number, number] {
  return [
    (value >>> 21) & 0x7f,
    (value >>> 14) & 0x7f,
    (value >>> 7) & 0x7f,
    value & 0x7f,
  ];
}

function readUint32BE(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] << 24) >>> 0) |
    (bytes[offset + 1] << 16) |
    (bytes[offset + 2] << 8) |
    bytes[offset + 3]
  );
}

function writeUint32BE(value: number): [number, number, number, number] {
  return [
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ];
}

function readAscii(bytes: Uint8Array, start: number, length: number): string {
  let out = "";
  const end = Math.min(bytes.length, start + length);
  for (let i = start; i < end; i++) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

function stripNulls(str: string): string {
  return str.replace(/\u0000+$/g, "").trim();
}

function decodeTextByEncoding(encoding: number, payload: Uint8Array): string {
  if (payload.length === 0) return "";
  try {
    if (encoding === 0) {
      return stripNulls(new TextDecoder("iso-8859-1").decode(payload));
    }
    if (encoding === 1) {
      // UTF-16 with BOM
      if (payload.length >= 2 && payload[0] === 0xfe && payload[1] === 0xff) {
        return stripNulls(new TextDecoder("utf-16be").decode(payload.subarray(2)));
      }
      if (payload.length >= 2 && payload[0] === 0xff && payload[1] === 0xfe) {
        return stripNulls(new TextDecoder("utf-16le").decode(payload.subarray(2)));
      }
      return stripNulls(new TextDecoder("utf-16le").decode(payload));
    }
    if (encoding === 2) {
      return stripNulls(new TextDecoder("utf-16be").decode(payload));
    }
    // encoding === 3 (UTF-8)
    return stripNulls(new TextDecoder("utf-8").decode(payload));
  } catch {
    return stripNulls(new TextDecoder("utf-8", { fatal: false }).decode(payload));
  }
}

function findNullTerminator(bytes: Uint8Array, start: number, isDoubleByte: boolean): number {
  if (!isDoubleByte) {
    for (let i = start; i < bytes.length; i++) {
      if (bytes[i] === 0x00) return i;
    }
    return bytes.length;
  }
  for (let i = start; i + 1 < bytes.length; i += 2) {
    if (bytes[i] === 0x00 && bytes[i + 1] === 0x00) return i;
  }
  return bytes.length;
}

function deUnsynchronize(bytes: Uint8Array): Uint8Array {
  const out: number[] = [];
  for (let i = 0; i < bytes.length; i++) {
    out.push(bytes[i]);
    if (bytes[i] === 0xff && i + 1 < bytes.length && bytes[i + 1] === 0x00) {
      i++; // skip inserted 0x00
    }
  }
  return new Uint8Array(out);
}

function normalizeGenre(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  // e.g. "(17)" or "(17)Rock"
  const parenMatch = /^\((\d+)\)(.*)$/.exec(trimmed);
  if (parenMatch) {
    const extra = parenMatch[2].trim();
    if (extra) return extra;
    const idx = Number.parseInt(parenMatch[1], 10);
    return ID3V1_GENRES[idx] ?? trimmed;
  }
  if (/^\d+$/.test(trimmed)) {
    const idx = Number.parseInt(trimmed, 10);
    return ID3V1_GENRES[idx] ?? trimmed;
  }
  return trimmed;
}

function parseId3v1(bytes: Uint8Array): Partial<Mp3Tags> | null {
  if (bytes.length < 128) return null;
  const start = bytes.length - 128;
  if (readAscii(bytes, start, 3) !== "TAG") return null;

  const decoder = new TextDecoder("iso-8859-1");
  const title = stripNulls(decoder.decode(bytes.subarray(start + 3, start + 33)));
  const artist = stripNulls(decoder.decode(bytes.subarray(start + 33, start + 63)));
  const album = stripNulls(decoder.decode(bytes.subarray(start + 63, start + 93)));
  const year = stripNulls(decoder.decode(bytes.subarray(start + 93, start + 97)));

  let comment = "";
  let track = "";
  if (bytes[start + 125] === 0x00 && bytes[start + 126] !== 0x00) {
    comment = stripNulls(decoder.decode(bytes.subarray(start + 97, start + 125)));
    track = String(bytes[start + 126]);
  } else {
    comment = stripNulls(decoder.decode(bytes.subarray(start + 97, start + 127)));
  }

  const genreByte = bytes[start + 127];
  const genre = genreByte < ID3V1_GENRES.length ? ID3V1_GENRES[genreByte] : "";

  return { title, artist, album, year, comment, track, genre };
}

export async function parseMp3File(file: File): Promise<ParsedMp3File> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const tags = createEmptyTags();

  let hasId3v2 = false;
  let id3v2Version: string | null = null;
  let audioStartOffset = 0;

  // Check trailing ID3v1
  const hasId3v1 =
    bytes.length >= 128 && readAscii(bytes, bytes.length - 128, 3) === "TAG";
  const audioEndOffset = hasId3v1 ? bytes.length - 128 : bytes.length;

  // Parse ID3v2 header if present
  if (bytes.length >= 10 && readAscii(bytes, 0, 3) === "ID3") {
    const major = bytes[3];
    const revision = bytes[4];
    const flags = bytes[5];
    const tagSize = readSynchsafeInt(bytes, 6);
    const hasFooter = major === 4 && (flags & 0x10) !== 0;

    hasId3v2 = true;
    id3v2Version = `ID3v2.${major}.${revision}`;
    audioStartOffset = Math.min(bytes.length, 10 + tagSize + (hasFooter ? 10 : 0));

    let tagBody: Uint8Array = bytes.subarray(10, Math.min(bytes.length, 10 + tagSize));
    const isTagUnsync = (flags & 0x80) !== 0;
    if (isTagUnsync && major < 4) {
      tagBody = deUnsynchronize(tagBody);
    }

    let cursor = 0;
    // Skip extended header if present
    if ((flags & 0x40) !== 0 && tagBody.length >= 4) {
      if (major === 3) {
        const extSize = readUint32BE(tagBody, 0);
        cursor = Math.min(tagBody.length, 4 + extSize);
      } else if (major === 4) {
        const extSize = readSynchsafeInt(tagBody, 0);
        cursor = Math.min(tagBody.length, extSize);
      }
    }

    if (major === 3 || major === 4) {
      while (cursor + 10 <= tagBody.length) {
        if (tagBody[cursor] === 0x00) break; // Padding reached
        const frameId = readAscii(tagBody, cursor, 4);
        if (!/^[A-Z0-9]{4}$/.test(frameId)) break;

        const frameSize =
          major === 4
            ? readSynchsafeInt(tagBody, cursor + 4)
            : readUint32BE(tagBody, cursor + 4);
        const frameFlags2 = tagBody[cursor + 9];
        cursor += 10;

        if (frameSize <= 0 || cursor + frameSize > tagBody.length) break;
        let frameData: Uint8Array = tagBody.subarray(cursor, cursor + frameSize);
        cursor += frameSize;

        // Handle ID3v2.4 frame-level unsynchronization & data length indicator
        if (major === 4) {
          if ((frameFlags2 & 0x01) !== 0 && frameData.length >= 4) {
            frameData = frameData.subarray(4);
          }
          if ((frameFlags2 & 0x02) !== 0) {
            frameData = deUnsynchronize(frameData);
          }
        }

        if (frameData.length < 1) continue;

        if (
          frameId === "TIT2" ||
          frameId === "TPE1" ||
          frameId === "TALB" ||
          frameId === "TPE2" ||
          frameId === "TYER" ||
          frameId === "TDRC" ||
          frameId === "TRCK" ||
          frameId === "TCON"
        ) {
          const encoding = frameData[0];
          const text = decodeTextByEncoding(encoding, frameData.subarray(1));
          if (frameId === "TIT2" && !tags.title) tags.title = text;
          else if (frameId === "TPE1" && !tags.artist) tags.artist = text;
          else if (frameId === "TALB" && !tags.album) tags.album = text;
          else if (frameId === "TPE2" && !tags.albumArtist) tags.albumArtist = text;
          else if ((frameId === "TYER" || frameId === "TDRC") && !tags.year) {
            tags.year = text.slice(0, 4);
          } else if (frameId === "TRCK" && !tags.track) tags.track = text;
          else if (frameId === "TCON" && !tags.genre) {
            tags.genre = normalizeGenre(text);
          }
        } else if (frameId === "COMM" && !tags.comment && frameData.length > 4) {
          const encoding = frameData[0];
          const isDouble = encoding === 1 || encoding === 2;
          const descEnd = findNullTerminator(frameData, 4, isDouble);
          const textStart = descEnd + (isDouble ? 2 : 1);
          if (textStart < frameData.length) {
            tags.comment = decodeTextByEncoding(encoding, frameData.subarray(textStart));
          }
        } else if (frameId === "APIC" && !tags.cover && frameData.length > 4) {
          const encoding = frameData[0];
          const mimeEnd = findNullTerminator(frameData, 1, false);
          let mimeType = readAscii(frameData, 1, mimeEnd - 1).trim().toLowerCase();
          if (!mimeType || mimeType === "jpg") mimeType = "image/jpeg";
          if (mimeType === "png") mimeType = "image/png";

          const picTypeIndex = mimeEnd + 1;
          const descStart = picTypeIndex + 1;
          if (descStart < frameData.length) {
            const isDouble = encoding === 1 || encoding === 2;
            const descEnd = findNullTerminator(frameData, descStart, isDouble);
            const imgStart = descEnd + (isDouble ? 2 : 1);
            if (imgStart < frameData.length) {
              tags.cover = {
                mimeType,
                data: frameData.slice(imgStart),
              };
            }
          }
        }
      }
    }
  }

  // Fallback to ID3v1 for any missing fields
  if (hasId3v1) {
    const v1 = parseId3v1(bytes);
    if (v1) {
      if (!tags.title && v1.title) tags.title = v1.title;
      if (!tags.artist && v1.artist) tags.artist = v1.artist;
      if (!tags.album && v1.album) tags.album = v1.album;
      if (!tags.year && v1.year) tags.year = v1.year;
      if (!tags.track && v1.track) tags.track = v1.track;
      if (!tags.genre && v1.genre) tags.genre = v1.genre;
      if (!tags.comment && v1.comment) tags.comment = v1.comment;
    }
  }

  return {
    tags,
    hasId3v2,
    id3v2Version,
    hasId3v1,
    audioStartOffset,
    audioEndOffset,
    originalBytes: bytes,
  };
}

function encodeUtf16LeWithBom(text: string): Uint8Array {
  const buf = new Uint8Array(2 + text.length * 2);
  buf[0] = 0xff;
  buf[1] = 0xfe;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    buf[2 + i * 2] = code & 0xff;
    buf[2 + i * 2 + 1] = (code >>> 8) & 0xff;
  }
  return buf;
}

function encodeAsciiBytes(text: string): Uint8Array {
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) {
    out[i] = text.charCodeAt(i) & 0x7f;
  }
  return out;
}

function buildFrame(frameId: string, body: Uint8Array): Uint8Array {
  const frame = new Uint8Array(10 + body.length);
  for (let i = 0; i < 4; i++) {
    frame[i] = frameId.charCodeAt(i);
  }
  const sizeBytes = writeUint32BE(body.length);
  frame[4] = sizeBytes[0];
  frame[5] = sizeBytes[1];
  frame[6] = sizeBytes[2];
  frame[7] = sizeBytes[3];
  frame[8] = 0x00;
  frame[9] = 0x00;
  frame.set(body, 10);
  return frame;
}

function buildTextFrame(frameId: string, value: string): Uint8Array {
  const encoded = encodeUtf16LeWithBom(value);
  const body = new Uint8Array(1 + encoded.length);
  body[0] = 0x01; // UTF-16 with BOM (universal compatibility on Windows/macOS/iOS/Android)
  body.set(encoded, 1);
  return buildFrame(frameId, body);
}

function buildCommentFrame(comment: string): Uint8Array {
  const encoded = encodeUtf16LeWithBom(comment);
  // 0x01 (UTF-16 BOM) + "eng" + empty desc (FF FE 00 00) + encoded text
  const body = new Uint8Array(1 + 3 + 4 + encoded.length);
  body[0] = 0x01;
  body[1] = 0x65; // e
  body[2] = 0x6e; // n
  body[3] = 0x67; // g
  body[4] = 0xff;
  body[5] = 0xfe;
  body[6] = 0x00;
  body[7] = 0x00;
  body.set(encoded, 8);
  return buildFrame("COMM", body);
}

function buildApicFrame(cover: Mp3CoverArt): Uint8Array {
  const mimeBytes = encodeAsciiBytes(cover.mimeType || "image/jpeg");
  // 0x00 (ISO-8859-1) + mime + 0x00 + 0x03 (Front Cover) + 0x00 (empty desc) + image bytes
  const body = new Uint8Array(1 + mimeBytes.length + 1 + 1 + 1 + cover.data.length);
  let offset = 0;
  body[offset++] = 0x00;
  body.set(mimeBytes, offset);
  offset += mimeBytes.length;
  body[offset++] = 0x00;
  body[offset++] = 0x03; // Front Cover
  body[offset++] = 0x00; // Empty description
  body.set(cover.data, offset);
  return buildFrame("APIC", body);
}

export function writeMp3Tags(parsed: ParsedMp3File, tags: Mp3Tags): Blob {
  const rawAudio = parsed.originalBytes.subarray(
    parsed.audioStartOffset,
    parsed.audioEndOffset
  );

  const frames: Uint8Array[] = [];
  if (tags.title.trim()) frames.push(buildTextFrame("TIT2", tags.title.trim()));
  if (tags.artist.trim()) frames.push(buildTextFrame("TPE1", tags.artist.trim()));
  if (tags.album.trim()) frames.push(buildTextFrame("TALB", tags.album.trim()));
  if (tags.albumArtist.trim()) {
    frames.push(buildTextFrame("TPE2", tags.albumArtist.trim()));
  }
  if (tags.year.trim()) frames.push(buildTextFrame("TYER", tags.year.trim()));
  if (tags.track.trim()) frames.push(buildTextFrame("TRCK", tags.track.trim()));
  if (tags.genre.trim()) frames.push(buildTextFrame("TCON", tags.genre.trim()));
  if (tags.comment.trim()) frames.push(buildCommentFrame(tags.comment.trim()));
  if (tags.cover && tags.cover.data.length > 0) {
    frames.push(buildApicFrame(tags.cover));
  }

  // If all tags & cover art were cleared, output pure lossless MP3 audio without ID3 header
  if (frames.length === 0) {
    return new Blob([new Uint8Array(rawAudio)], { type: "audio/mpeg" });
  }

  const totalFramesSize = frames.reduce((sum, f) => sum + f.length, 0);
  const id3Header = new Uint8Array(10);
  id3Header[0] = 0x49; // I
  id3Header[1] = 0x44; // D
  id3Header[2] = 0x33; // 3
  id3Header[3] = 0x03; // ID3v2.3
  id3Header[4] = 0x00;
  id3Header[5] = 0x00;
  const sizeBytes = writeSynchsafeInt(totalFramesSize);
  id3Header[6] = sizeBytes[0];
  id3Header[7] = sizeBytes[1];
  id3Header[8] = sizeBytes[2];
  id3Header[9] = sizeBytes[3];

  const output = new Uint8Array(10 + totalFramesSize + rawAudio.length);
  output.set(id3Header, 0);
  let cursor = 10;
  for (const frame of frames) {
    output.set(frame, cursor);
    cursor += frame.length;
  }
  output.set(rawAudio, cursor);

  return new Blob([output], { type: "audio/mpeg" });
}

export async function normalizeCoverImageFile(file: File): Promise<Mp3CoverArt> {
  const mime = file.type.toLowerCase();
  if (mime === "image/jpeg" || mime === "image/jpg" || mime === "image/png") {
    const data = new Uint8Array(await file.arrayBuffer());
    return {
      mimeType: mime === "image/png" ? "image/png" : "image/jpeg",
      data,
    };
  }

  // Convert WebP / other browser-supported image formats to standard JPEG for universal player support
  const imgUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode the selected image."));
      el.src = imgUrl;
    });

    const maxDim = 1200;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");
    ctx.drawImage(img, 0, 0, width, height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Failed to encode JPEG cover."))),
        "image/jpeg",
        0.92
      );
    });
    return {
      mimeType: "image/jpeg",
      data: new Uint8Array(await blob.arrayBuffer()),
    };
  } finally {
    URL.revokeObjectURL(imgUrl);
  }
}
