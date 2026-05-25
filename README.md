# Pokédex App

Una aplicación web interactiva que usa de base la API de Pokémon para mostrar una Pokédex dinámica con búsqueda, filtros por tipo y modo oscuro.

---

# 🚀 Características

- 🔍 Buscador en tiempo real
- 🎨 Filtro por tipos de Pokémon
- 🌙 Modo oscuro
- ⚡ Carga dinámica desde PokéAPI
- 🧠 Uso de Async/Await y Promise.all
- 📱 Diseño responsive
- ⏳ Loader mientras se cargan los datos

---

# 🛠️ Tecnologías usadas

- HTML5
- CSS3
- JavaScript 
- PokéAPI
- Visual Studio Code

---

# 📡 API utilizada

Se utiliza la API pública de Pokémon:

https://pokeapi.co/

---

# 📂 Estructura del proyecto


project/
│
├── index.html
├── style.css
├── script.js
└── assets/
```

---

# ⚙️ Funcionalidades principales

## 📥 Fetch de Pokémon

La aplicación realiza 200 peticiones a la API utilizando:

- `fetch()`
- `async/await`
- `Promise.all()`

---

## 🎴 Render dinámico

Cada Pokémon se renderiza dinámicamente creando cards con:

- imagen
- nombre
- ID
- tipos

---

## 🔎 Sistema de búsqueda

El usuario puede buscar Pokémon en tiempo real usando:

```js
pokemon.name.includes(search)
```

---

## 🧪 Filtro por tipo

Filtra Pokémon según su tipo:

- fuego
- agua
- planta
- electrico

---

## 🌙 Dark Mode

Permite alternar entre modo claro y oscuro usando:

```js
classList.toggle("dark")
```

---

# ▶️ Cómo ejecutar el proyecto

1. Clona el repositorio

```bash
git clone TU-REPOSITORIO
```

2. Abre el proyecto

```bash
cd pokedex
```

3. Ejecuta el `index.html`

Puedes usar:

- Live Server
- VSCode
- Navegador directamente

---

# 🧠 Conceptos practicados

Este proyecto practica:

- Manipulación del DOM
- Eventos
- Async/Await
- Promesas
- Fetch para obtener la info de la API
- Render dinámico
- Metodos de Arrays (`map`, `filter`)
- Responsive Design

---

# ¡Gracias por leer!
