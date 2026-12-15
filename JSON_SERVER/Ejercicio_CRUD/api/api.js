export default async function getApillamar(url, opciones, callback, callbackError) {
  try {
    const datos = await fetch(url, opciones);
    const result = await datos.json();

    callback(result);
  } catch (error) {
    callbackError(error);
  }
}
