export function bacaFileSebagaiDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("File tidak bisa dibaca"));
      }
    };

    reader.onerror = () => reject(new Error("File tidak bisa dibaca"));
    reader.readAsDataURL(file);
  });
}
