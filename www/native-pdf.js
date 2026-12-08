import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

async function blobToBase64(blob) {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

window.savePdfNative = async function(blob, fileName, title) {
  if (!Capacitor.isNativePlatform()) return false;
  const data = await blobToBase64(blob);
  const saved = await Filesystem.writeFile({
    path: fileName,
    data,
    directory: Directory.Cache,
    recursive: true
  });
  await Share.share({
    title,
    text: "Monthly Turf Ledger records",
    url: saved.uri,
    dialogTitle: "Save or share monthly PDF"
  });
  return true;
};
