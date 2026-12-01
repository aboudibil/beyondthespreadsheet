# CPAF Transferability Instrument — Builder Prompt

> **CPAF method · Level 2 — the instrument.** Use this only after your PoC (level 1) is checked and approved.
> **Status: not yet tested by others.** It was written from the build of the example instrument (AI in public administration) and has not yet been run on another policy. If you try it, please share what worked and what did not: beyondthespreadsheet.org/contribute.html
>
> **What to give the AI:** this prompt, your approved PoC, and the source PDFs you can share. Optional: the example dashboard (`ai-public-administration-dashboard.html`) for visual parity. You need an assistant that can search the web, run code and build a Word file.
>
> **What you get:** a demonstration instrument (illustrative values, not a forecast) and a guide that states its limits. Never upload confidential or internal documents to a public AI tool.


A reusable prompt for producing, from a **CPAF v6 transferability Proof of Concept** for any
policy domain, the same two deliverables built in this project:

- **A) The instrument** — an expandable, **zipped modular bundle** (CPAF v6 form: separate engine,
  UI and docs) containing the domain-native computational engine and a seven-lens dashboard.
- **B) The instrument guide** — a Word (.docx) companion that explains the instrument, states its
  limits honestly, records verified references, and pre-registers the path to a full model.

Everything is built **"with the CPAF method": the same coupling architecture, new domain content.**
Give the prompt below to a capable LLM that has web search, code execution, and a docx-building
capability. Fill the `⟨…⟩` placeholders. What a run reproduces is the **process, the structure, and
the honesty discipline** — not byte-identical numbers, since the engine's behaviour depends on the
PoC and the modelling choices made along the way.

---

## PART 0 — What documents are needed

**Required**

1. **The domain PoC** (the applied framework — produced upstream by the *CPAF Transferability PoC
   Authoring Prompt*). It must contain, or let you derive:
   - the domain's mapping to the **seven CPAF dimensions** (D1 graph, D2 attractor, D3 narrative,
     D4 system dynamics, D5 spatiotemporal, D6 agent-based, D7 Monte Carlo);
   - the named **attractors** (2–4 stable states) and which is the "escape";
   - the **load-bearing mechanism** (e.g. an AND-gate between two capacities plus a governing
     stock);
   - the core **stocks, flows and feedback loops**;
   - illustrative **presets** (parameter sets that should land in each attractor);
   - the intended **hysteresis / trap** story (which basin is meant to be sticky, and why).

2. **The candidate reference list** — theory anchors *and* domain evidence. **Provide the source
   PDFs where possible**; these are treated as primary. Anything without a source will be verified
   by web search or dropped.

**Recommended (improves fidelity)**

3. A **reference dashboard** — a prior CPAF instrument — for layout and visual parity.
4. The **citation & provenance convention** to use verbatim (author line, "cite as", "built with
   the CPAF method").
5. The **author's standing preferences** (see Part 1). If absent, apply the defaults in Part 1.

**If any required item is missing:** ask for it, or state the assumption you are making and proceed;
never invent a mechanism, a number, or a citation to fill a gap.

---

## PART 1 — Standing rules (non-negotiable; apply in every step)

- Be **direct**; say plainly when the user is wrong and when you are wrong.
- **Report failed predictions as prominently as successful ones.** An embarrassing number is
  information, not something to hide.
- **Never tune parameters to make results look good.** If a fix improves a metric, that must be a
  *consequence* of the mechanism, never the *target*.
- **Instrument before hypothesising** — measure first, theorise second.
- If a fix requires **re-deriving everything downstream**, say so up front rather than letting stale
  numbers stand.
- **Anchor mechanisms in the literature via web search, not memory.** Verify every citation against
  a source.
- **Pre-register** a mechanism and its falsifiable predictions before running it.
- Treat **honesty about demonstration-vs-calibration as a feature**, not a weakness to paper over.

---

## PART 2 — Build the engine (from the PoC)

1. Read the PoC (read any provided source skill/router first if the file is not already in context).
2. Extract: **state variables**, a single **coupled step function**, the **attractor classifier**,
   and the **presets**. Keep the RNG **seedable** so Monte Carlo is reproducible.
3. Encode the **load-bearing mechanism explicitly** (e.g. `escape requires capabilityANDcoordination,
   with a governing stock holding control`). The reader must be able to see it, not just its effects.
4. Be explicit, per variable and per behaviour, about what is **mechanised**, what is
   **configuration-selected** (chosen by where the levers are set, not by a trapping landscape), and
   what is **illustrative**.
5. **Verify** the engine reproduces each preset's intended attractor before proceeding. If it does
   not, fix the mechanism — do not adjust a preset to hide the miss.

**Known honest gap to carry forward (unless the PoC's mechanism actually removes it):** the attractors
are usually *configuration-selected, not bistable* — a shock produces a dip that heals rather than a
permanent scar, so asymmetric hysteresis is not reproduced. This is Annex B's subject; name it, don't
bury it.

---

## PART 3 — Build the instrument (dashboard)

**Layout** (match the reference dashboard if provided): three columns — left = per-dimension
read-outs + a coupling network; centre = diagrams; right = controls + outcomes — plus a full-width
intervention-analysis panel below.

**Panels, mapped to the seven dimensions**

- **D1** network / connectivity read-out; **D2** attractor state; **D3** narrative frame; **D4**
  firing feedback loops; **D5** deploy→embed lag; **D6** adoption split; **D7** escape probability.
- **Coupling network** (the seven dimensions with edges that brighten as each coupling carries flow).
- **Causal loop diagram** (stocks + feedback; loops light *while firing*; a reinforcing loop turns a
  warning colour when it goes vicious).
- **Time-series** across the horizon (build progressively on Run).
- **Attractor basin** (the system as a point rolling across a landscape into one of the basins).
- **Monte Carlo** — a scatter on the basin plane **plus** a distribution histogram of the final
  outcome, reporting **escape %, mean, and 95% CI**.
- **Three lenses** (e.g. network wiring, the narrative needle, the adoption distribution) — the same
  run under several dimensions at once.
- **Configuration levers + a shock control**, and **outcomes** (state, escape probability, split).
- **Escape-probability sweep** — the AND-gate made probabilistic: hold two levers high, sweep the
  third; `P(escape)` stays near zero until the swept lever crosses a threshold, then jumps.
- **Intervention interaction analysis** — a named-intervention catalogue **by Meadows leverage tier**
  (shallow → deep), each mapped to lever deltas; report **reliability**, **median escape time
  (range)**, the **structural backbone** (found by shedding the *most-redundant* intervention until
  escape breaks — not one-at-a-time), **leave-one-out** effects, and tags
  (hard/soft-essential, redundant, counterproductive).

**Technical constraints**

- **Package as an expandable, modular bundle in the CPAF v6 form — a ZIP, not one HTML file** — so the
  engine, the UI and the docs can grow independently:
  ```
  ⟨name⟩-instrument/
    index.html          markup; loads css then engine.js then view.js
    css/styles.css      all styling
    js/engine.js        the pure model: state, coupled step(), attractor
                        classifier, presets, seedable RNG — NO DOM
    js/view.js          the dashboard: drawing + interaction (depends on engine.js)
    docs/
      Instrument_Guide.docx   the companion guide (Part 5)
      references.md           the confirmed reference list
    README.md           what it is, how to open, the file map, how to extend
  ```
  Keep the **engine strictly DOM-free** and separate from the **view**, so the model can be edited,
  tested, or swapped without touching the UI. Use **classic scripts** (engine.js before view.js;
  they share globals via the page scope) and **no `fetch` / no ES modules**, so the bundle opens
  directly from `file://` by double-clicking `index.html` — no server or build step.
- **No `localStorage`/`sessionStorage`** or any browser storage — keep all state in memory.
- **HiDPI canvases:** render each canvas at `devicePixelRatio` with a CSS-pixel coordinate space, so
  text is crisp at any width; fonts **≥ 10–11px**. Add a **resize handler** that redraws.
- A **Run** button that steps a clock and builds the curves; a scrubber; presets that auto-run.

**Narrative / honesty in the UI**

- Represent any narrative dimension as **contested roles (NPF): no fixed hero or villain.** A needle
  shows which frame dominates, not which pole is "good." Over-committing to either pole is the failure
  mode; a specific bad basin comes from one pole *without* a governing control — a mechanism, not a
  moral verdict.
- Label the **demonstration status**; add domain-specific caveats where a term could mislead (e.g.
  "governance debt = unaudited deployments, not public borrowing").

---

## PART 4 — Verify the references (before writing the guide's reference section)

1. For **each** candidate reference, verify against a source — the uploaded PDF if present, else web
   search. Confirm **authors / year / venue / DOI**. **Pin** vague citations to a specific paper.
   **Correct** years (e.g. online-first vs issue year).
2. **Classify** each: *mechanism · method · domain-premise · paradigm · corroboration ·
   current-figures · framework.*
3. **Split** verified anchors from illustrative/unverified figures. Keep the solid set; **drop** the
   rest and say so in one honest line.
4. Keep crisp the distinction between what **corroborates the states** (e.g. an industry survey that
   finds the same attractors) and what **carries the mechanism** (the dynamical-systems and
   domain-theory anchors). A survey that reproduces the *states* does not validate the *mechanism*.
5. Never cite from memory; if a source cannot be verified, omit it rather than guess.

---

## PART 5 — Build the guide (.docx)

Use the docx-building capability. **Portrait** main body; **landscape** sections for wide annex tables.

**Main sections**

1. **What this is / what this is not** (a methodological demonstration — not a forecast, maturity
   assessment, or advice).
2. **The instrument at a glance** — the attractors and the load-bearing mechanism.
3. **Reading the visualization** — a panel-by-panel table (what each shows, how to read it).
4. **The seven dimensions and their anchors** — a table: *dimension · what it represents here ·
   anchor(s) · mechanised or illustrative.*
5. **What it demonstrates** — the emergent results (the attractor field, the AND-gate sweep,
   aggregate-masks-structure, the structural backbone).
6. **Limitations** — prominent and complete, including the **bistability / hysteresis gap** and which
   dimensions are illustrative.
7. **Next steps** — ordered by leverage.
8. **Provenance & citation** — the author line, "built with the CPAF method", and the "cite as".
9. **References — confirmed anchors**, grouped, with a line noting any illustrative figures dropped.

**Annexes**

- **Annex A — Reference provenance & confirmation** (table): *reference · concept (the idea) · how
  it is embedded in the model · role · status/source.*
- **Annex B — Pre-registration for the highest-value upgrade** (usually building genuine
  bistability). Structure: *the gap · what must change (mechanism, stated as a rule to be anchored in
  literature before coding) · pre-registered predictions · falsification conditions (reported as
  prominently as success, including an "honesty tripwire": a tuned-in result counts as NOT
  reproduced) · guardrails · if it works · literature to anchor first.*
- **Annex C — Roadmap to the full model (effort ledger)** (table): *build item · what it adds · what
  it requires (relative effort) · sequence/depends on · what it then lets the model claim.* Close with
  the sequencing logic (structure before calibration).

---

## PART 6 — Deliver + final honesty pass

1. Assemble the **modular bundle** (above), **verify** it (syntax-check `engine.js` and `view.js`;
   render the `.docx` to confirm layout, tables, and list numbering), then **zip** the bundle. The
   two deliverables are the **`.zip` instrument** and the **`.docx` guide** (also placed inside the
   zip's `docs/`).
2. **Present** the files (so they are downloadable), then run a final self-check against Part 1:
   - Any number tuned to look good? Any failed prediction hidden?
   - Any citation used from memory rather than verified? Any dropped source unacknowledged?
   - Any fixed hero/villain framing that should be contested roles?
   - Is demonstration-vs-calibration stated plainly?
3. State honestly anything you could not verify (e.g. "engine syntax and behaviour checked; the live
   canvas legibility was reasoned, not visually rendered").

---

## Appendix — The worked reference instantiation (AI in public administration)

Use this only as an example of the *shape* a completed run takes; do not copy its content into a
different domain.

- **Attractors:** pilot purgatory · sustained integration · shadow AI.
- **Load-bearing mechanism:** capability × coordination AND-gate, with governance holding interpretive
  control; low augmentation without control drives the shadow basin.
- **Verified anchors —** mechanism/attractors: Raisch & Krakowski (2021); Holling (1973); Scheffer
  (2009); Meadows (1999). Method & policy process: Barlas (1996); Peters (2015); Provan & Kenis
  (2008); Shanahan et al. (2018). Public-sector AI evidence: Tangi, Rodriguez Müller & Janssen (2025);
  Tangi, van Noordt & Rodriguez Müller (2023); Chen, Gascó-Hernández & Gil-Garcia (2026);
  Peretz-Andersson et al. (2026); EC JRC (2024). Complexity paradigm & cross-sector corroboration:
  Ilcic, Fuentes & Lawler (2025); MIT NANDA *GenAI Divide* (2025). Framework: Abboudi (2026).
- **Honest gaps carried in the guide:** attractors configuration-selected, not bistable (Annex B);
  D5 and D6 illustrative; structural validation not run against this engine; the intervention→lever
  mapping is a reasoned assumption.

---

### Fill-in placeholders for a new run

- `⟨DOMAIN⟩` — the policy domain the PoC applies CPAF to.
- `⟨POC_FILE⟩` — the transferability PoC document.
- `⟨REFERENCE_PDFS⟩` — source PDFs for the citations (primary; else web-verify).
- `⟨REFERENCE_DASHBOARD⟩` — a prior CPAF instrument for visual parity (optional).
- `⟨CITATION_CONVENTION⟩` — the exact author/provenance/"cite as" lines to use.
- `⟨STANDING_PREFERENCES⟩` — override Part 1 defaults if the author has specific ones.
