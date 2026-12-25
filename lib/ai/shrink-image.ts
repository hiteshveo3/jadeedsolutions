/* Browser only: turns a picked screenshot or photo into a small JPEG (longest side MAX_SIDE px)
   so it uploads fast and costs few tokens. From the AFS assistant. */

const MAX_SIDE = 1280;
const MAX_INPUT_BYTES = 15 * 1024 * 1024;

export type ChatPhoto = { dataUrl: string; base64: string };

export const photoFromDataUrl = (dataUrl: string): ChatPhoto => ({ dataUrl, base64: dataUrl.slice(dataUrl.indexOf(",") + 1) });

export async function shrinkImage(file: File): Promise<ChatPhoto> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image (JPG, PNG or WebP).");
  if (file.size > MAX_INPUT_BYTES) throw new Error("That image is over 15 MB. Please choose a smaller one.");
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("That image couldn't be opened. Please try a JPG or PNG.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Images aren't supported in this browser.");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return photoFromDataUrl(canvas.toDataURL("image/jpeg", 0.82));
}
