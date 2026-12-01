# Autonomous Decision & Topology Visualizer System

Web-based routing decision and topology analysis panel built on **Fairy-Stockfish Largeboard** and **Flask**. Topologies are modeled as board variants (FEN + `.ini` rules), evaluated via UCI search (`go depth` and `go mate`), filtered against a Centipawn (CP) threshold, and exported as JSON or PDF reports.

- **Live Application:** [https://oldchess.vercel.app/](https://oldchess.vercel.app/)

---

## Project Structure

```text
.
├── .gitignore                 # Keeps local binaries, presentations, and generated files out of Git
├── README.md                  # Project overview, setup, API reference, and embed examples
├── api/
│   └── index.py               # Vercel serverless entry point for Flask
├── ini/                       # Fairy-Stockfish variant definitions and starting positions
│   ├── capablanca.ini         # 10×8 Capablanca setup with archbishops and chancellors
│   ├── crazyhouse.ini         # 8×8 Crazyhouse setup with piece drops
│   ├── shatranj.ini           # Historical Shatranj position under Shatranj rules
│   ├── standard_chess.ini     # Standard 8×8 chess starting position
│   ├── variants.ini           # Backend default 10×10 cylindrical topology
│   └── xiangqi.ini            # 9×10 Xiangqi starting position
├── lang/
│   └── lang.json              # English and Turkish translation catalogue
├── scratch/
│   └── add_slides.py          # Utility for editing the project presentation
├── app.py                     # Flask API and Fairy-Stockfish UCI process management
├── embed-demo.html            # Interactive script widget and iframe examples
├── engine.zip                 # Linux x86-64 Fairy-Stockfish engine archive
├── index.html                 # Visualizer, engine controls, and CP filter
├── requirements.txt          # Python dependencies
├── scenarios.html            # Custom FEN scenario management
├── test_live.html             # Manual browser harness for the decision API
├── test_payload.json          # Example decision API request body
├── vercel.json                # API routing and cache headers on Vercel
└── widget.js                  # Loads the visualizer iframe into a host page
```


---

## Core Features

1. **Topology Visualizer (`index.html`):**
   - Supports `8x8` (Standard, Shatranj, Crazyhouse), `10x8` (Capablanca), and `10x9` (Xiangqi) grids.
   - Move history navigation (`Start`, `Back`, `Forward`) and `Flip` board toggle (allows playing as Black while the engine responds as White).
   - Shatranj mode labels `Ferz (F)` and `Alfil (A)` pieces and enforces `[variant:shatranj]` inheritance.
2. **Decision Engine & Mansuba Solver (`app.py`):**
   - **Depth Search (`go depth 1..25`):** Evaluates best next-hop route (`bestmove`), full Principal Variation (`pv`), and Centipawn (`cp`) score.
   - **Mate Search (`go mate N`):** Dedicated problem/mansuba solver that searches for forced mate in `N` moves and parses `score mate` output.
   - **Autonomous Simulation:** Plays both sides step-by-step on the board for live testing.
3. **Scenario Pool (`scenarios.html`):**
   - Opens in a separate tab for adding, saving, and deleting custom FEN strings via copy-paste.
   - Syncs across open tabs via `localStorage`.
4. **CP Filter & Reporting:**
   - Compares engine score against a user-defined minimum CP threshold (`APPROVED` / `REJECTED`).
   - Exports single-column **PDF** and **JSON** decision reports in Turkish or English.

---

## API Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Checks server status and engine binary availability. |
| `/api/decision` | `POST` | Runs engine analysis (`fen`, `variant_name`, `variants_ini`, `depth`, `mode`, `mate_moves`). |
| `/api/legalmoves` | `POST` | Runs `go perft 1` and returns legal moves for the active FEN and variant. |
| `/api/external/random-puzzle` | `GET` | Fetches a random topology FEN from the Chess.com public API. |

---

## Local Setup

```bash
pip install -r requirements.txt
python app.py
```

Open [the local application](http://localhost:5000/index.html). On Windows, place `fairy-stockfish-largeboard_x86-64-bmi2.exe` in the project root.


## Embedding the Visualizer

Open the [live embed demo](https://oldchess.vercel.app/embed-demo.html) after deploying this revision, or open the [local embed demo](http://localhost:5000/embed-demo.html) while Flask is running. The script widget starts in English with Shatranj. The direct iframe starts in Turkish with Capablanca. Use the **Best Next Move** button in either example to try the embedded engine controls.

### Script widget

Paste the container and script into the host page. Set `data-target` to the container ID. The script creates the iframe and loads the visualizer from the same server as `widget.js`.

```html
<div id="decision-widget"></div>
<script src="https://oldchess.vercel.app/widget.js"
        data-target="decision-widget"
        data-variant="shatranj"
        data-lang="en"
        data-height="760px"></script>
```

### Direct iframe

```html
<iframe src="https://oldchess.vercel.app/index.html?embed=1&amp;variant=capablanca&amp;lang=tr"
        title="Capablanca topology visualizer"
        width="100%" height="760" loading="lazy"></iframe>
```

With `embed=1`, set `variant` to `standard`, `shatranj`, `capablanca`, `crazyhouse`, or `xiangqi`, and `lang` to `en` or `tr`. To open a custom position, pass a URL-encoded `fen` to the iframe or use `data-fen` on the script. For local testing, replace the production origin in the snippets with `http://localhost:5000`.
