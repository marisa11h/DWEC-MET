export async function getAPICallback(url, callback) {
    const result = await fetch(url);
    const datos = await result.json();
    callback(datos);
}
