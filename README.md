# 🍽️ Sabor de mi Tierra

Aplicación móvil de recetas de cocina colombiana, organizadas por región geográfica. Desarrollada con **Ionic + Angular**, funciona 100% de manera local (sin base de datos externa ni conexión a internet para su funcionamiento principal).

---

## 📋 Descripción

Sabor de mi Tierra permite a los usuarios explorar la riqueza gastronómica de Colombia organizada en sus seis regiones: **Andina, Caribe, Pacífico, Orinoquía, Amazonía e Insular**. Cada receta incluye ingredientes detallados, un paso a paso de preparación y un enlace a un video de YouTube como recurso audiovisual complementario.

---

## ✨ Funcionalidades

- 🗺️ Exploración de recetas filtradas por región (con íconos circulares por región)
- 🔍 Buscador de recetas por nombre o ingrediente
- 📖 Ficha de receta con ingredientes, pasos numerados y datos generales (tiempo, dificultad)
- 🎬 Enlace directo a video de YouTube por receta
- ⭐ Sección de recetas destacadas en la pantalla principal
- 📱 Diseño responsivo, compatible con navegador y dispositivos Android (APK)
- 🎨 Interfaz con paleta de colores cálida (terracota / crema) y tipografía personalizada

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| [Ionic Framework 7](https://ionicframework.com/) | Componentes UI e híbrido móvil |
| [Angular](https://angular.io/) | Framework principal (NgModules) |
| [Capacitor](https://capacitorjs.com/) | Empaquetado nativo Android |
| TypeScript | Lógica de la aplicación |
| SCSS | Estilos personalizados |

> ✅ La app **no utiliza ninguna base de datos externa**. Todos los datos de las recetas están definidos localmente en `src/app/services/recipes.service.ts`.

---

## 📁 Estructura del proyecto
src/

├── app/

│   ├── models/

│   │   └── recipe.model.ts        # Interfaces Recipe, RegionInfo y datos de regiones

│   ├── services/

│   │   └── recipes.service.ts     # Datos locales de todas las recetas

│   ├── pages/

│   │   ├── home/                  # Pantalla principal (hero, búsqueda, regiones, destacadas)

│   │   ├── region/                # Listado de recetas filtradas por región

│   │   └── recipe-detail/         # Ficha completa de una receta

│   └── app-routing.module.ts      # Rutas de la app

├── assets/

│   ├── images/                    # Fotos de platos y regiones

│   └── fonts/                     # Fuente local (Pacifico) embebida para uso offline

└── theme/

└── variables.scss             # Paleta de colores personalizada
---

## ⚙️ Requisitos previos

- [Node.js](https://nodejs.org) (v18 o superior)
- Ionic CLI y Angular CLI:
```bash
  npm install -g @ionic/cli @angular/cli
```
- [Android Studio](https://developer.android.com/studio) (solo necesario para compilar el APK)

---

## 🚀 Instalación y ejecución

1. Clonar o descargar el proyecto
2. Instalar dependencias:
```bash
   npm install
```
3. Ejecutar en modo desarrollo (navegador):
```bash
   ionic serve
```
4. Abrir en el navegador: `http://localhost:8100/home`

---

## 📱 Generar APK para Android

```bash
ionic build
npx cap sync
npx cap open android
```

Esto abre **Android Studio**. Desde ahí:
1. Espera a que sincronice el proyecto (Gradle Sync)
2. Ve a **Build → Build Bundle(s) / APK(s) → Build APK(s)**
3. El APK generado queda en:
android/app/build/outputs/apk/debug/app-debug.apk

---

## 🎨 Paleta de colores

| Color | Hex | Uso |
|---|---|---|
| Terracota | `#C1693C` | Color primario, encabezados, botones |
| Dorado | `#E8A33D` | Acentos, badges |
| Crema | `#FAF3EC` | Fondo general |
| Café oscuro | `#4A2C2A` | Texto principal |

---

## 🗺️ Regiones incluidas

- Andina
- Caribe
- Pacífico
- Orinoquía
- Amazonía
- Insular

---

## 👤 Autor

Proyecto desarrollado como trabajo académico —**Angel Arley Martínez Hernández**

---

## 📄 Licencia

Proyecto de uso académico / educativo.
------Politecnico Gran Colombiano----
----Enfasis en programacion movil----
-----------Lastap--------------------
------------2026---------------------
