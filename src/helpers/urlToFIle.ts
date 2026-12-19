import axios from "axios";

async function urlToFile(url: string): Promise<File> {
  const response = await axios.get<Blob>(url, {
    responseType: "blob",
  });

  const blob = response.data;

  const filename = "image";

  return new File([blob], filename, {
    type: blob.type,
  });
}

export default urlToFile