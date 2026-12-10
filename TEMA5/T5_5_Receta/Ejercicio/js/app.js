document.addEventListener("DOMContentLoaded", () => {
 let todasLasRecetas = [];
 let favoritos = JSON.parse(localStorage.getItem("recetasFavoritas")) || [];
 
 const gridRecetas = document.getElementById("gridRecetas");
 const buscador = document.getElementById("buscador");
 const filtroCategoria = document.getElementById("filtroCategoria");
 const filtroDificultad = document.getElementById("filtroDificultad");
 const ordenarPor = document.getElementById("ordenarPor");
 const soloFavoritos = document.getElementById("soloFavoritos");
 const btnReset = document.getElementById("btnReset");
 const contadorResultados = document.getElementById("contadorResultados");
 const mensajeEstado = document.getElementById("mensajeEstado");
 // Estadísticas
 const statVisibles = document.getElementById("statVisibles");
 const statTiempoMedio = document.getElementById("statTiempoMedio");
 const statMejorValorada = document.getElementById("statMejorValorada");
 // Modal
 const modalDetalle = document.getElementById("modalDetalle");
 const modalCategoria = document.getElementById("modalCategoria");
 const modalTitulo = document.getElementById("modalTitulo");
 const modalCuerpo = document.getElementById("modalCuerpo");
 const btnCerrarModal = document.getElementById("btnCerrarModal");
 // Función auxiliar para crear nodos rápidamente
 function crearNodo(etiqueta, clases = "", texto = "") {
 const elemento = document.createElement(etiqueta);
 if (clases) elemento.className = clases;
 if (texto) elemento.textContent = texto;
 return elemento;
 }

 async function cargarRecetas() {
 try {
 const response = await fetch("./data/recetas_daw.json");
 if (!response.ok) {
 throw new Error(`Error HTTP ${response.status}: No se pudo cargar el JSON.`);
 }
 const datos = await response.json();
 todasLasRecetas = datos.recetas || [];
 rellenarCategorias(todasLasRecetas);
 actualizarVista();
 } catch (error) {
 mostrarMensaje(
 `No se pudieron cargar las recetas. Abre el proyecto con un servidor local (Live Server).
Detalle: ${error.message}`,
 true
 );
 contadorResultados.textContent = "0 recetas disponibles";
 }
 }
 function rellenarCategorias(recetas) {
 const categoriasUnicas = [...new Set(recetas.map(receta => receta.categoria))].sort();
 categoriasUnicas.forEach(categoria => {
 const option = crearNodo("option", "", categoria);
 option.value = categoria;
 filtroCategoria.appendChild(option);
 });
 }

 function filtrarRecetas(recetas) {
 const textoBusqueda = buscador.value.trim().toLowerCase();
 const categoriaSeleccionada = filtroCategoria.value;
 const dificultadSeleccionada = filtroDificultad.value;
 const filtrarFavs = soloFavoritos.checked;
 return recetas.filter(receta => {
 const coincideNombre = receta.nombre.toLowerCase().includes(textoBusqueda);
 const coincideCategoria = !categoriaSeleccionada || receta.categoria ===
categoriaSeleccionada;
 const coincideDificultad = !dificultadSeleccionada || receta.dificultad ===
dificultadSeleccionada;
 const coincideFavorito = !filtrarFavs || favoritos.includes(receta.id);
 return coincideNombre && coincideCategoria && coincideDificultad && coincideFavorito;
 });
 }
 function ordenarRecetas(recetas) {
 const criterio = ordenarPor.value;
 const copia = [...recetas];
 switch (criterio) {
 case "nombre-asc":
 return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
 case "tiempo-asc":
 return copia.sort((a, b) => a.tiempoTotal - b.tiempoTotal);
 case "valoracion-desc":
 return copia.sort((a, b) => b.valoracion - a.valoracion);
 default:
 return copia.sort((a, b) => a.id - b.id);
 }
 }

 function pintarRecetas(recetas) {
 gridRecetas.replaceChildren();
 ocultarMensaje();
 contadorResultados.textContent = `Mostrando ${recetas.length} de ${todasLasRecetas.length}
recetas`;
 actualizarEstadisticas(recetas);
 if (recetas.length === 0) {
 mostrarMensaje("Sin resultados: ninguna receta coincide con los filtros aplicados.", false);
 return;
 }
 const fragmento = document.createDocumentFragment();
 recetas.forEach(receta => {
 const esFavorita = favoritos.includes(receta.id);
 const article = crearNodo("article", "tarjeta-receta");
 const divSuperior = crearNodo("div");
 const tarjetaTop = crearNodo("div", "tarjeta-top");
 const badge = crearNodo("span", "badge", receta.categoria);
 const btnFav = crearNodo("button", esFavorita ? "btn-fav activo" : "btn-fav", esFavorita ?
"♥" : "♡");
 btnFav.type = "button";
 btnFav.title = "Guardar en favoritos";
 btnFav.addEventListener("click", () => alternarFavorito(receta.id));
 tarjetaTop.appendChild(badge);
 tarjetaTop.appendChild(btnFav);
 const titulo = crearNodo("h3", "", receta.nombre);
 const descripcion = crearNodo("p", "descripcion-breve", receta.descripcion);
 divSuperior.appendChild(tarjetaTop);
 divSuperior.appendChild(titulo);
 divSuperior.appendChild(descripcion);
 const divInferior = crearNodo("div");
 const metaInfo = crearNodo("div", "meta-info");
 const spanDif = crearNodo("span", "", `Dificultad: ${receta.dificultad}`);
 const spanTiempo = crearNodo("span", "", `Tiempo: ${receta.tiempoTotal} min`);
 const spanVal = crearNodo("span", "", `Nota: ${receta.valoracion.toFixed(1)} ★`);
 metaInfo.appendChild(spanDif);
 metaInfo.appendChild(spanTiempo);
 metaInfo.appendChild(spanVal);
 const btnDetalle = crearNodo("button", "btn-primario", "Ver receta");
 btnDetalle.type = "button";
 btnDetalle.addEventListener("click", () => mostrarDetalle(receta));
 divInferior.appendChild(metaInfo);
 divInferior.appendChild(btnDetalle);
 article.appendChild(divSuperior);
 article.appendChild(divInferior);
 fragmento.appendChild(article);
 });
 gridRecetas.appendChild(fragmento);
 }
 function actualizarVista() {
 const filtradas = filtrarRecetas(todasLasRecetas);
 const ordenadas = ordenarRecetas(filtradas);
 pintarRecetas(ordenadas);
 }

 function mostrarDetalle(receta) {
 modalCategoria.textContent = `${receta.categoria} · ${receta.cocina}`;
 modalTitulo.textContent = receta.nombre;
 modalCuerpo.replaceChildren();

 const divResumen = crearNodo("div", "modal-resumen");
 const datosResumen = [
 ["Dificultad:", receta.dificultad],
 ["Tiempo total:", `${receta.tiempoTotal} min (Prep: ${receta.tiempoPreparacion}m / Cocción: $
{receta.tiempoCoccion}m)`],
 ["Raciones:", `${receta.raciones} personas`],
 ["Valoración:", `${receta.valoracion} ★ (${receta.numeroValoraciones} votos)`]
 ];
 datosResumen.forEach(([etiqueta, valor]) => {
 const span = document.createElement("span");
 const strong = crearNodo("strong", "", `${etiqueta} `);
 span.appendChild(strong);
 span.appendChild(document.createTextNode(valor));
 divResumen.appendChild(span);
 });

 const secIngredientes = crearNodo("div", "modal-seccion");
 const h4Ing = crearNodo("h4", "", "Ingredientes");
 const ulIng = crearNodo("ul", "lista-ingredientes");
 receta.ingredientes.forEach(ing => {
 const li = document.createElement("li");
 const strong = crearNodo("strong", "", `${ing.nombre}: `);
 li.appendChild(strong);
 li.appendChild(document.createTextNode(`${ing.cantidad} ${ing.unidad}`));
 ulIng.appendChild(li);
 });
 secIngredientes.appendChild(h4Ing);
 secIngredientes.appendChild(ulIng);
 // 3. Sección Pasos
 const secPasos = crearNodo("div", "modal-seccion");
 const h4Pasos = crearNodo("h4", "", "Pasos de elaboración");
 const olPasos = crearNodo("ol", "lista-pasos");
 receta.pasos.forEach(paso => {
 const li = crearNodo("li", "", paso);
 olPasos.appendChild(li);
 });
 secPasos.appendChild(h4Pasos);
 secPasos.appendChild(olPasos);
 // 4. Sección Alérgenos
 const secAlergenos = crearNodo("div", "modal-seccion");
 const h4Alergenos = crearNodo("h4", "", "Alérgenos");
 secAlergenos.appendChild(h4Alergenos);
 if (receta.alergenos.length > 0) {
 const boxAlergenos = crearNodo("div", "alergenos-box");
 receta.alergenos.forEach(alergeno => {
 const tag = crearNodo("span", "tag-alergeno", alergeno);
 boxAlergenos.appendChild(tag);
 });
 secAlergenos.appendChild(boxAlergenos);
 } else {
 const pSin = crearNodo("p", "sin-alergenos", "Sin alérgenos declarados");
 secAlergenos.appendChild(pSin);
 }
 modalCuerpo.appendChild(divResumen);
 modalCuerpo.appendChild(secIngredientes);
 modalCuerpo.appendChild(secPasos);
 modalCuerpo.appendChild(secAlergenos);
 modalDetalle.showModal();
 }

 function alternarFavorito(idReceta) {
 if (favoritos.includes(idReceta)) {
 favoritos = favoritos.filter(id => id !== idReceta);
 } else {
 favoritos.push(idReceta);
 }
 localStorage.setItem("recetasFavoritas", JSON.stringify(favoritos));
 actualizarVista();
 }
 function actualizarEstadisticas(recetasVisibles) {
 statVisibles.textContent = recetasVisibles.length;
 if (recetasVisibles.length === 0) {
 statTiempoMedio.textContent = "0 min";
 statMejorValorada.textContent = "-";
 return;
 }
 const sumaTiempos = recetasVisibles.reduce((acc, r) => acc + r.tiempoTotal, 0);
 const mediaTiempo = Math.round(sumaTiempos / recetasVisibles.length);
 statTiempoMedio.textContent = `${mediaTiempo} min`;
 const mejor = [...recetasVisibles].sort((a, b) => b.valoracion - a.valoracion)[0];
 statMejorValorada.textContent = `${mejor.nombre} (${mejor.valoracion} ★)`;
 }
 function mostrarMensaje(texto, esError) {
 mensajeEstado.textContent = texto;
 mensajeEstado.classList.remove("oculto", "error");
 if (esError) {
 mensajeEstado.classList.add("error");
 }
 }
 function ocultarMensaje() {
 mensajeEstado.classList.add("oculto");
 }

 buscador.addEventListener("input", actualizarVista);
 filtroCategoria.addEventListener("change", actualizarVista);
 filtroDificultad.addEventListener("change", actualizarVista);
 ordenarPor.addEventListener("change", actualizarVista);
 soloFavoritos.addEventListener("change", actualizarVista);
 btnReset.addEventListener("click", () => {
 buscador.value = "";
 filtroCategoria.value = "";
 filtroDificultad.value = "";
 ordenarPor.value = "defecto";
 soloFavoritos.checked = false;
 actualizarVista();
 });
 btnCerrarModal.addEventListener("click", () => modalDetalle.close());
 modalDetalle.addEventListener("click", (e) => {
 if (e.target === modalDetalle) {
 modalDetalle.close();
 }
 });
 cargarRecetas();
});