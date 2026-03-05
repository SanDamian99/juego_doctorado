# La Tesis Infinita — Escape Room Doctoral

> *"Un doctorado es un escape room donde la puerta de salida es tu propia tesis. Y la llave, lamentablemente, sos vos."*

Juego web tipo escape room para estudiantes doctorales. 10 niveles que van de problemas bien definidos (matrícula, siglas, bibliografía) a problemas mal definidos (laberinto metodológico, defensa).

**Temas académicos:** IA generativa vs. simbólica, cognición 4E, tipos de conocimiento de Vervaeke, PICCOLO, GABRIEL, equity-first design, contextos LMIC, gradient of inference.

---

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
# → Abre http://localhost:5173
```

---

## 📁 Estructura del proyecto

```
clase_doctorado/
├── index.html                  # Entry HTML (Vite)
├── package.json
├── vite.config.js              # Vite: base='./' para GitHub Pages
└── src/
    ├── main.jsx                # Entry point React
    ├── App.jsx                 # Máquina de estados principal
    ├── styles/
    │   └── globals.css         # Design system (tokens WCAG AA)
    ├── config/
    │   ├── narratives.js       # Textos de Casciari (intro, transiciones)
    │   ├── levels.js           # Metadatos de niveles (duración, pistas, tipo)
    │   └── levelData.js        # Datos de puzzles por nivel (preguntas, K/W)
    ├── utils/
    │   └── helpers.js          # Utilidades puras: fmtTime, shuffle, generateMaze...
    ├── components/
    │   └── common/             # Componentes compartidos
    │       ├── Header.jsx      # Barra de estado (timer, café, crisis, pistas)
    │       ├── HintPanel.jsx   # Panel lateral de pistas y notas
    │       ├── LevelWrapper.jsx# Encabezado estándar de nivel
    │       ├── Confetti.jsx    # Efecto visual de victoria
    │       └── Transition.jsx  # Pantalla entre niveles (narrativa)
    ├── screens/                # Pantallas principales
    │   ├── IntroScreen.jsx     # Bienvenida + nombre
    │   ├── LevelMap.jsx        # Mapa visual del progreso
    │   ├── VictoryScreen.jsx   # Diploma doctoral
    │   └── ActivityScreen.jsx  # Actividad literaria grupal (Golem, etc.)
    └── levels/                 # Componente de cada nivel
        ├── Level1.jsx          # La Matrícula (form + MCQ)
        ├── Level2.jsx          # El Seminario de las Siglas (drag & drop)
        ├── Level3.jsx          # La Búsqueda Bibliográfica (search + select)
        ├── Level4.jsx          # El Marco Teórico (ordering)
        ├── Level5.jsx          # El Comité Evaluador (dialogue MCQ ×9)
        ├── Level6.jsx          # El Laberinto Metodológico (maze + questions)
        ├── Level7.jsx          # La Recolección de Datos (resource mgmt)
        ├── Level8.jsx          # La Noche Antes del Deadline (typing game)
        ├── Level9.jsx          # La Revisión por Pares (error detection)
        └── Level10.jsx         # La Defensa (open-ended synthesis)
```

---

## 🏗️ Build y Deploy (GitHub Pages)

### Build manual

```bash
npm run build
# Genera dist/ — subir ese directorio a GitHub Pages
```

### GitHub Actions (automático)

Crear `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci && npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 🎨 Design System

Colores con ratio WCAG AA garantizado:

| Token         | Valor     | Uso               | Ratio sobre --bg |
|---------------|-----------|-------------------|-----------------|
| `--text`      | `#E8E6DF` | Cuerpo principal  | ~13:1 (AAA)     |
| `--muted`     | `#B2B5BE` | Texto secundario  | ~5.4:1 (AA)     |
| `--amber`     | `#F59E0B` | Acentos/títulos   | ~6.2:1 (AA)     |
| `--green`     | `#10B981` | Éxito             | ~5.1:1 (AA)     |
| `--red`       | `#EF4444` | Error             | ~4.8:1 (AA)     |
| `--indigo-light` | `#A5B4FC` | Badges/info    | ~6.1:1 (AA)     |

---

## ⚙️ Restricciones técnicas (según spec original)

- **Sin** `localStorage`, `sessionStorage`, bases de datos, APIs externas
- Estado 100% en memoria (React state)
- Completamente estático — apto para GitHub Pages
- Responsive: funciona en laptop y tablet

---

## 📖 Actividad Literaria (post-juego)

Tres textos para reflexión grupal:
1. **El Golem** — lenguaje, instrucción literal, tipos de conocimiento
2. **Der Sandmann (Hoffmann)** — autómata Olimpia, ilusión, test de Turing
3. **La última pregunta (Asimov)** — escala de la IA, entropía, relevance realization
