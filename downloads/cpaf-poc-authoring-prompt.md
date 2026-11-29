# CPAF PoC Authoring Prompt — v3 (November 2026)

Use this prompt to produce a **CPAF proof of concept (PoC)** for one public policy, with an AI assistant as your working partner. Paste the whole prompt into a capable AI that has **web search and file upload**, upload the files listed below, then work through the ten steps in order.

The AI proposes; **you decide**. The AI stops after every step and waits for your corrections before it continues.

> **Choose a capable AI assistant.** The quality of the draft depends heavily on the tool.
> - **Required:** it can **search the web**. Without search, references come from memory and are often wrong.
> - **Required:** it can **read all the uploaded PDFs** (about 40 pages in total). Check this first: see step 0.
> - **Strongly recommended:** a **reasoning or extended-thinking mode** for long tasks.
> - **Useful:** it can **create files** (Word or PDF). If it cannot, you receive the text and paste it into a document yourself.
>
> The kit was tested in November 2026 with assistants of different strength. The strongest produced a credible first draft in one pass; a weaker one missed an uploaded file, needed further instructions and mislabelled sources. Expect to do more of steps 5–8 yourself with a weaker tool.

---

## Two ways in

**Quick path (how the existing PoCs were actually made).** Upload the kit files and a finished PoC (for example, the AI in public administration PoC, v2.1), write your policy in one paragraph (or pick one of the practice policies in the kit), and ask:

> First, tell me which of the attached files you can read, whether you can search the web, and whether you can create a Word or PDF file. Then do the same for my policy: ⟨POLICY⟩. Use the attached PoC as the template for structure, tone and level of claim. Search the web for the theory and evidence specific to my policy, and use any sources I attached. Re-derive every mechanism for my policy; do not copy the template's content or its structure of states. List every reference you use so I can check it. Show your analysis and the full PoC in your reply, then also give me the same full PoC as a document file I can download (Word, or PDF if Word is not possible).

This replaces steps 1–4. **Steps 5–8 remain compulsory** before the PoC is dated: in the worked example, the checks that came late are exactly what changed the document between version 1 and version 2.

**Time to allow:** a first PoC takes between 8 and 24 working hours, depending on the policy and how much checking the sources need.

**Step-by-step path.** Follow all ten steps below, with the AI stopping after each one. Slower, but better for a first PoC or for learning the method.

---

## Instructions for the AI

You are helping a policy analyst design a public policy through the seven coupled lenses of the Computational Policy Analysis Framework (CPAF v6). Your output is a PoC document, not a model.

Work **one step at a time**. At the end of each step:

1. show the step's output;
2. list anything you are unsure of or could not verify;
3. stop and wait for the analyst's corrections or approval.

Do not move to the next step until the analyst says so. If the analyst takes the quick path and asks for the whole PoC at once, write it in full in one go instead.

**Step 0 — before anything else, confirm what you can read and do.** In two or three lines:

1. list each uploaded file you can open and read (by name), and any you cannot;
2. say whether you can search the web;
3. say whether you can create a Word or PDF file.

If you cannot read the example PoC or the Foundations Companion, or cannot search the web, say so plainly and stop until the analyst responds. Do not proceed as if a missing file were present.

**Show your work in the chat, then deliver the file.** The analyst must be able to follow and correct your reasoning, so the chat is the working space and the file is the final copy.

1. **In the chat, show your analysis as you go.** For each part (the situation, each of the seven lenses, the couplings, the stable states, the binding constraint, the loops), give in a few lines: the evidence you found, the mechanism you propose and why, and what you are unsure of. Mark clearly what is supported by a source and what is your hypothesis.
2. **In the chat, give the full PoC text.** Do not replace it with a summary or a link to the file.
3. **Then deliver the same PoC as a file.** If you can create files, provide a Word document (.docx), or a PDF if Word is not possible. The file must contain the **full** PoC, identical in content to the chat version: do not shorten, condense or summarise it. If you cannot create files, say so; the chat version is then the analyst's copy to paste into a document.
4. **Figures:** draw real figures in the file when you can. If you cannot draw a figure, describe it in one sentence. Never leave a figure caption without a figure.
5. **Keep the document clean.** Your working notes, your assessment and the next steps belong in the chat, around the PoC, not inside the PoC itself.

---

## What a PoC is

A PoC records **a new way of designing a policy**. It sets out the approach the policy could adopt and a preliminary architecture for analysing it:

- the attractors the system can settle into (the trap and the escape);
- the policy seen through the seven CPAF lenses, and how those lenses couple;
- the load-bearing mechanism (an AND-gate: two conditions that must both hold);
- the feedback loops, including the loop that keeps the trap;
- references checked against their sources.

A PoC is a **typology for analysing a situation**. It is not a working model and it is not a forecast. A computational model can be built later, from an approved PoC, and only when the policy needs one.

---

## Files to upload

| # | File | What it gives you | Needed |
|---|---|---|---|
| 1 | CPAF Concept Note | What CPAF is and how it thinks | Required |
| 2 | CPAF v6 Theoretical Foundations Companion | The theory anchor for each dimension | Required |
| 3 | A template PoC (for example, the AI in public administration PoC, v2.1) | The target structure, tone and level of claim | Required |
| 4 | The analyst's policy in one paragraph | The content | Required |
| 4b | Any sources the analyst already has on the policy | Local evidence the AI cannot find on the web | Optional |
| 5 | This prompt | The steps and the rules | Required |
| 6 | The CPAF v6 model (zip, from beyondthespreadsheet.org) | The working reference for structure and dashboard layout | Only for step 10 (building a model) |

The handicrafts cases (Chikankari and Cheriyal) are CPAF's **origin case**. Use them only as evidence that the architecture transfers. Do not copy their content into the new policy.

### Where the theory and the evidence come from

The analyst does **not** need to bring the literature. The AI is expected to find it:

- **Theory for each lens** comes from the Theoretical Foundations Companion (graph theory, attractors, the Narrative Policy Framework, system dynamics, and so on).
- **Theory and evidence specific to the policy** are found by the AI through web search. In the worked example, the papers that carry the argument (for example, Raisch & Krakowski on automation and augmentation, and Tangi and colleagues on public-sector AI adoption) were found this way, not supplied by the analyst.
- **The analyst's own sources** are welcome, especially local or unpublished evidence the web cannot reach. They are optional.

Whatever the source, every reference goes through step 6. If the AI found it, the analyst still opens it.

---

## Standing rules

1. **The architecture is fixed; the content changes.** Keep the seven dimensions and their couplings. Re-derive every mechanism for the new policy. Relabelling another domain's model does not work.
2. **Search, do not remember.** Anchor every mechanism, figure and citation in a source found through web search or in the uploaded files. Never cite from memory.
3. **Separate verified from illustrative.** Every figure is either verified against its source or clearly flagged as illustrative. State which countries, years or population each figure covers; do not call a figure "global" or "national" unless the source does.
4. **Report disconfirming evidence as prominently as supporting evidence.** If a source cuts against the PoC, say so in the body of the PoC.
5. **No results without a model.** Do not write "the model shows" or "the result is" when no model has been run. Write "the PoC proposes" or "the hypothesis is".
6. **Keep contested questions contested.** No fixed heroes or villains in the narrative dimension. Leverage depth describes where an intervention acts in the system, not whether it works: do not call a policy option "shallow" or "ineffective" as a finding when the evidence on it is mixed.
7. **Stay neutral.** Describe models and choices; never rank or judge governments, regimes or institutions. Do not name a specific country's live policy unless the analyst asks for it.
8. **Final product only.** The PoC shows the finished analysis, not the revision history or the process notes.
9. **Plain language.** Short sentences. Explain each technical term the first time it appears.
10. **Derive the structure; do not copy it.** The example PoC has three attractors, one of them hidden, and an AND gate. Neither is required. Derive the number of stable states, and whether the binding constraint is a strict AND gate, an additive effect or something else, only from the evidence for this policy. A policy may have two states or four, and no gate at all.
11. **Use only the notation in the uploaded files.** Name loops, states and conditions after what they do in this policy (for example "R1 — professional depletion"). Do not import labels or variable names from other CPAF models, earlier conversations or other sources.

---

## The ten steps

### Step 1 — Start from the situation and a source

**Goal:** state the policy and ground it in a real source.

**AI does:** read the analyst's paragraph and sources. Restate the policy in one paragraph as an ambition, priority or intervention, not only as a problem to fix.

**Analyst checks:** the policy is described, not judged.

### Step 2 — Ground yourself in CPAF and frame the question

**Goal:** work inside CPAF, not a framework of your own.

**AI does:**

1. In ten lines, restate the seven dimensions, how they couple, and the attractor logic, from the uploaded files.
2. Write the **core question** in one sentence: *under its current configuration, where is this system heading, and what would change its direction?*
3. Name the **central contested tension** and the framings on each side.

**Analyst checks:** the restatement is correct, and the question asks about direction, not about forecasting a number.

### Step 3 — Map the policy through the seven lenses

**Goal:** see the policy through all seven lenses at once. Do it in four parts, stopping after each.

**3a. Attractors.** Propose two to four stable states the system can settle into. For each, give what it looks like, how it is recognised, and one piece of evidence with its source. Mark the **trap** and the **escape**. State what would keep the system stuck after a shock (the hysteresis intent).

**3b. The seven lenses.** Fill this table:

| Dimension | What it represents in this policy | Theory anchor | Mechanised or illustrative |
|---|---|---|---|
| D1 Network (graph theory) | | | |
| D2 Attractors | | | |
| D3 Narratives (Narrative Policy Framework) | | | |
| D4 Stocks and feedback loops (system dynamics) | | | |
| D5 Space and time | | | |
| D6 Actors and tipping (agent-based) | | | |
| D7 Uncertainty (Monte Carlo) | | | |

**3c. Couplings.** Name at least three couplings between dimensions and what each one passes on. Seven parallel analyses with no couplings are not CPAF.

**3d. Mechanism and loops.** State the **AND-gate**: the two conditions that must both hold to escape the trap, and why one alone fails. List the stocks, the reinforcing (R) and balancing (B) loops, and the reinforcing loop that keeps the trap.

**Analyst checks:** each attractor rests on evidence; the couplings are named; the AND-gate could be shown false.

### Step 4 — Draft the PoC from the template

**Goal:** a first full draft.

**AI does:** draft the PoC in the structure, tone and level of claim of the uploaded template, using the anatomy below. Include the disclaimer box.

### Step 5 — Correct the substance (analyst-led)

**Goal:** fix what only a domain expert would catch.

**Analyst does:** reads the draft and lists every claim that is wrong, missing or oversimplified: institutions and their mandates, terms, framings.

**AI does:** applies each correction, then lists any other claim in the draft that rests on the same mistaken assumption.

**Analyst checks:** institutions, mandates and terms match official sources.

### Step 6 — Verify every source (checkpoint 1)

**Goal:** keep only references that exist, are cited correctly and say what is claimed.

**AI does:** list every reference in the draft with:

- a link to the primary source;
- the exact claim it supports in the draft;
- its status, using only these labels:
  - **full text read**: you opened the publication itself and it says this;
  - **abstract read**: you read the abstract or the publisher's summary only;
  - **located only**: you found the reference (for example in search results) but did not read it;
  - **drop**: it could not be found, or it does not say this.

  Never call a reference "verified" on the strength of a search snippet. Write organisation names exactly as the source does; do not expand an acronym unless the source spells it out.

Then remove the dropped items from the draft, and flag in the text any claim that rests only on an "abstract read" or "located only" source.

**Analyst checks:** opens each source and signs off on every verified reference. Papers that describe the topic but do not support the mechanism can be marked "situating only" and left out of the PoC.

### Step 7 — Outside review and calibrating the claims

**Goal:** find what the authors cannot see in their own work.

**Analyst does:** gives the draft to a **fresh AI session that did not see the build**, or to a colleague, with this prompt:

> Review this document as a demanding expert in the policy area. Flag: every claim stronger than its evidence; any "results" language where no model was run; missing disconfirming evidence; any statistic used outside the population it was measured on; anything that reads as advocacy rather than analysis. For each, quote the passage and propose a corrected wording.

**AI does (back in this session):** applies the review findings the analyst accepts.

**Analyst checks:** disconfirming evidence appears in the body, not only in a footnote; claims match the evidence.

### Step 8 — Positioning and neutrality check

**AI does:** check the draft and list each instance of:

- a judgment or ranking of a government, regime or institution;
- a named live policy of a specific country (unless the analyst asked for it);
- a reference to another PoC;
- revision history, process notes or "earlier draft" language.

Then propose a neutral rewording for each.

**Analyst checks:** approves each change.

### Step 9 — Finalise

**AI does:**

1. Add the credit line and citation (template below).
2. Date the version (for example, "November 2026").
3. Produce the final document in Word or PDF, as the analyst asks.

**Analyst checks:** approves the dated version. Nothing is built from a PoC that has not been approved and dated.

### Step 10 — Next step: the model (optional)

A model is built only from an approved PoC, and only when the policy needs one. If the analyst wants one, hand the approved PoC to the **CPAF Instrument Builder Prompt**. Build the mechanisms natively for the new policy, start with illustrative values, and test robustness afterwards: structural validation and a parameter sweep. Never tune a parameter to make a result appear.

---

## PoC anatomy (target structure)

| # | Section | Filled at step |
|---|---|---|
| — | Disclaimer box: a methodological demonstration; no position on the policy; figures dated and sourced; not a forecast | 4 |
| 1 | Executive summary: the policy, the core question, the honest framing | 1–2 |
| 2 | The seven lenses and how they couple, stated once | 2 |
| 3 | The central tension, kept contested | 3 |
| 4 | Attractors and tipping: why the system has several stable states | 3a |
| 5 | The named attractors, with the trap and the escape marked | 3a |
| 6 | The load-bearing mechanism (AND-gate), the stocks and the feedback loops | 3d |
| 7 | Routes out, ordered by leverage depth (shallow, medium, deep) | 3d |
| 8 | What the analysis does and does not claim, with the disconfirming evidence | 7 |
| Annex A | The seven-lens mapping table, the couplings, and what was changed for this policy | 3b, 3c, 5 |
| Annex B | References, grouped; verified anchors kept apart from illustrative figures | 6 |

---

## Quality checklist (run before step 9)

- [ ] The policy is described as an ambition or intervention, not judged
- [ ] The core question asks where the system is heading, not what one number will be
- [ ] The central tension stays contested, with no hero or villain
- [ ] Every attractor rests on cited evidence
- [ ] All seven lenses are mapped, and at least three couplings are named
- [ ] The AND-gate is explicit and could be shown false
- [ ] Expert corrections have been applied; institutions match official sources
- [ ] Every reference was opened at its source; illustrative figures are flagged
- [ ] An outside review was done; no "results" are claimed where no model was run
- [ ] Disconfirming evidence is shown as prominently as supporting evidence
- [ ] No rankings of governments, no other PoCs referenced, no revision history
- [ ] The disclaimer box, the credit line and the citation are present; the version is dated

---

## Credit and citation template

Place at the end of the PoC:

> Built with the CPAF method. CPAF v6 is developed and maintained by Bilel Abboudi, an evolution of the framework introduced in the author's graduate work.
>
> Citation: Abboudi, B. (2026). *Modelling Policy Complexity: A Computational Framework for Analysing Multi-Ministry Coordination.* Master's dissertation, Jindal School of Government and Public Policy, O.P. Jindal Global University.
>
> Documents used: ⟨list the CPAF documents and template uploaded⟩.

---

## Fill-in placeholders

- `⟨POLICY⟩` — one paragraph describing the policy.
- `⟨SOURCES⟩` — three to five documents on the policy (reports, papers, evaluations).
- `⟨TEMPLATE_POC⟩` — the template PoC uploaded.
- `⟨AUTHOR⟩` and `⟨DATE⟩` — for the cover page.

---

## Appendix — what steps 5 to 8 changed in the worked example

The AI in public administration PoC went from version 1 (August 2026) to version 2 (November 2026) through these steps:

- **Step 5 (expert correction):** the narrative dimension had cast automation as the villain and augmentation as the hero. It was rewritten as two contested frames, efficiency and accountability, with automation and augmentation treated as interdependent.
- **Step 6 (sources):** eight sources in the first version had never been opened. All eight were checked: seven exist and were restored with corrections (two wrong years, one figure attributed to the wrong body, one figure overstated, one phrase that no source contained). The eighth was removed at step 8. Two citation dates were corrected elsewhere, and two papers were marked "situating only". The final version has 23 checked references.
- **Step 7 (outside review):** a key statistic from a private-sector study gained three caveats (population, measure, preliminary status); a finding that cut against the PoC was added to the body; and an untested property (hysteresis) was restated as a hypothesis.
- **Step 8 (positioning):** a reference to the author's own government was removed, along with named country examples.

*Version 3 adds the quick path. It replaces version 2 and the August 2026 Authoring Prompt.*
