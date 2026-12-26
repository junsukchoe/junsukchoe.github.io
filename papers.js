(() => {
  "use strict";

  // Illustrative scenes and plain-language summaries. The publication list remains
  // the source of the selection, author order, contribution markers, venue and links.
  const stories = {
    C21: {
      question: "What color are the sails on the right?",
      art: ["bay", "arch"],
      diagram: "focus",
      alt: "The right sails are white. FOCUS adds the scores from two views, each with one boat masked by noise, then subtracts 2α times the scores with both boats masked.",
      summary: "They’re white. FOCUS keeps one image clear at a time. It combines the two sets of word scores and discounts what the model predicts when both images are masked.",
      pdf: "https://aclanthology.org/2026.aacl-short.42.pdf",
      notes: [
        ["FOCUS keeps the boats in order and processes three views in one batch. Noise masks the right image, the left image or both.", "Figure 4", 4],
        ["Each view gives scores for the next token. FOCUS subtracts α times the noise-only scores from each of the two focused predictions. That gives the 2α in the diagram.", "Equation 4", 4]
      ],
      results: {
        caption: "Qwen2.5-VL-7B accuracy on the Mantis-Eval validation set.",
        source: "Table 6", page: 7,
        columns: [["Setting"], ["Accuracy (%) ↑"]],
        rows: [
          ["Without noise masking", "71.43"],
          ["Without reference subtraction", "61.90"],
          ["FOCUS", "76.19"]
        ]
      }
    },
    C18: {
      question: "Where does one image end?",
      art: ["bay", "arch"],
      diagram: "delimiter-scaling",
      alt: "Red sails on the left, white sails on the right. Both images stay visible. Gold brackets mark the start and end tokens whose hidden states are scaled up.",
      summary: "Gold brackets mark each image’s start and end tokens. We amplify their signals with both boats in view, helping the model keep the two sail colors apart.",
      pdf: "https://proceedings.iclr.cc/paper_files/paper/2026/file/aebf6284fe85a8f44b4785d41bc8249a-Paper-Conference.pdf",
      notes: [
        ["The model processes both pictures in a single pass. Each pair of brackets encloses the visual tokens from one picture."],
        ["In selected layers, we multiply the hidden states of these boundary tokens by a factor greater than one. This reduces interference between images without retraining.", "Equation 2", 5]
      ],
      results: {
        caption: "MuirBench accuracy (%) by model size for Qwen2.5-VL.",
        source: "Table 1", page: 7,
        columns: [["Method"], ["3B"], ["7B"], ["32B"]],
        rows: [
          ["Baseline", "37.31", "45.23", "53.12"],
          ["Token scaling", "42.42", "48.15", "53.82"]
        ]
      }
    },
    C16: {
      question: "Can a model learn without forgetting?",
      art: ["conovs"],
      alt: "Illustrative masks of a cat, a streetcar and a fountain represent COCO, the original dataset, Cityscapes, the new dataset, and ADE20K, the unseen dataset.",
      summary: "ConOVS learns a decoder update for each new dataset. To segment a scene, it uses the image and class names to mix those updates into the original decoder.",
      pdf: "https://papers.neurips.cc/paper_files/paper/2025/file/184cfed554856b4812b19cd0235a0f6a-Paper-Conference.pdf",
      notes: [
        ["The cat, tram and fountain illustrate three tests after learning Cityscapes. The model has seen COCO and Cityscapes but has never trained on ADE20K."],
        ["ConOVS scores how well the image and the class names match each new dataset. The higher score sets the weight of that dataset’s decoder update.", "Figure 3", 5]
      ],
      results: {
        caption: "Change in panoptic quality (PQ points) after adapting FC-CLIP to Cityscapes.",
        source: "Table 1(a)", page: 6,
        columns: [["Method"], ["COCO", "Original"], ["Cityscapes", "New"], ["ADE20K", "Zero-shot"]],
        rows: [
          ["Fine-tuning", "−22.7", "+20.1", "−10.3"],
          ["ConOVS", "+0.3", "+20.2", "+2.5"]
        ]
      }
    },
    C15: {
      question: "Is forgetting cheaper than retraining?",
      art: ["vila"],
      alt: "FILA needs full-model gradients. VILA uses the two LoRA factors. On TOFU with a 10% forget set and Llama 2-7B, FILA took 9.22 GPU hours, retraining 2.08 and VILA 0.36.",
      summary: "FILA can cost more than retraining. VILA corrects Fisher information estimates and identifies which weights to target using only gradients from LoRA adapters.",
      pdf: "https://arxiv.org/pdf/2508.21300",
      notes: [
        ["Both methods train only the adapters. On TOFU’s 10% split, FILA spent 9.10 GPU hours scoring weights and 0.12 updating adapters.", "Table 1", 4],
        ["VILA accounts for nonzero means by centering gradients. It combines both LoRA factors’ variances per set and takes the forget-to-retain ratio.", "Algorithm 1", 6]
      ],
      results: {
        caption: "TOFU · Llama 2-7B. GPU hours by forget set size and storage for importance maps.",
        source: "Table 3", page: 8,
        columns: [["Method"], ["1%"], ["5%"], ["10%"], ["Storage"]],
        rows: [
          ["Retrain", "2.28", "2.18", "2.08", "—"],
          ["FILA", "0.27", "1.27", "9.22", "25 GB"],
          ["VILA", "0.04", "0.18", "0.36", "0.3 GB"]
        ]
      }
    },
    C14: {
      question: "Why is the middle update zero?",
      art: ["negmerge"],
      alt: "Three runs change three weights. The first column averages to +2, the middle has conflicting signs, and the last averages to −3. Subtracting the merged changes gives −2, 0 and +3.",
      summary: "Across fine-tuning runs on the data to forget, the middle weight moves both ways. NegMerge reverses the average change only where all runs agree on the sign.",
      pdf: "https://arxiv.org/pdf/2410.05583",
      notes: [
        ["Three runs use different settings on the same data. In this example, the middle weight changes by +2, −1 and +2. The average is +1, but one sign conflict rules it out."],
        ["The outer columns average to +2 and −3. NegMerge subtracts the merged vector from the original weights. With a scale of 1, the updates are −2, 0 and +3.", "Figure 2", 4]
      ],
      results: {
        caption: "CLIP ViT-B/32 accuracy (%) when forgetting Cars and retaining ImageNet.",
        source: "Table 3", page: 7,
        columns: [["Weights used"], ["Cars ↓", "Forget"], ["ImageNet ↑", "Retain"]],
        rows: [
          ["All", "31.7", "60.4"],
          ["Conflicting signs", "40.2", "60.2"],
          ["NegMerge", "27.4", "60.4"]
        ]
      }
    },
    C13: {
      question: "Was there really a balloon?",
      art: ["reconstruction"],
      alt: "The original townscape has no balloon. Three of four imagined scenes add one, illustrating how a caption can introduce a detail missing from the original.",
      summary: "No. ConVis turns four captions into four images. If those images support a word like “balloon” more strongly than the original does, ConVis lowers its score.",
      pdf: "https://ojs.aaai.org/index.php/AAAI/article/download/32689/34844",
      notes: [
        ["Hyper-SDXL turns each of four sampled captions into an image. In this example, three pictures add a balloon.", "Figure 3", 3],
        ["ConVis contrasts the original next-token scores with the average across the generated images. This lowers the score for “balloon” here.", "Equation 2", 3]
      ],
      results: {
        caption: "LLaVA-1.5 hallucination rates (%) on COCO val2014, averaged over three 500-image samples.",
        source: "Table 1", page: 4,
        columns: [["Decoding"], ["Captions ↓", "CHAIRₛ"], ["Objects ↓", "CHAIRᵢ"]],
        rows: [
          ["Greedy", "22.4", "7.4"],
          ["Beam search", "19.5", "6.4"],
          ["ConVis", "18.4", "6.4"]
        ]
      }
    }
  };

  const section = document.getElementById("selected-papers");
  // Follow the newest-first order of the Publications list.
  const entries = [...document.querySelectorAll("#publication-list .pub[data-selected]")]
    .map(pub => {
      const id = pub.querySelector("span").textContent.trim();
      return { id, pub, title: pub.querySelector("h3").textContent, story: stories[id] };
    })
    .filter(entry => entry.story);
  const count = entries.length;
  if (!section || !count) return;

  const wrap = n => ((n % count) + count) % count;

  const deck = section.querySelector("#paper-slides");
  const controls = section.querySelector(".paper-controls");
  const counter = controls.querySelector(".paper-position");
  const status = section.querySelector(".paper-announcement");
  const modal = section.querySelector("dialog");
  const zoom = modal.querySelector(".zoom-content");
  const format = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content) node.textContent = content;
    return node;
  };

  // Keep cached illustrations in sync with this script, including file previews.
  const assetVersion = new URL(document.currentScript.src).search;
  function artwork(story) {
    const frame = format("span", "paper-art");
    frame.setAttribute("role", "img");
    frame.setAttribute("aria-label", story.alt);
    function addImage(id, width, height) {
      const img = new Image(width, height);
      img.alt = "";
      img.src = "assets/selected/" + id + ".svg" + assetVersion;
      img.draggable = false;
      frame.append(img);
    }
    for (const id of story.art) {
      addImage(id, 480 / story.art.length, story.diagram ? 148 : 210);
    }
    if (story.diagram) {
      frame.classList.add("with-diagram");
      addImage(story.diagram, 480, 62);
    }
    return frame;
  }

  function byline(pub) {
    const line = pub.querySelector("h3 + p").cloneNode(true);
    line.className = "paper-authors";
    // Keep each name, including those without a group class, on one line.
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      walker.currentNode.nodeValue = walker.currentNode.nodeValue
        .replace(/([^,\s]) (?=\S)/g, "$1\u00a0");
    }
    return line;
  }

  function links(pub) {
    const citation = format("div", "paper-citation");
    const title = pub.querySelector("h3 a");
    const venue = pub.querySelector(".venue").textContent.trim().replace(/\.$/, "");
    citation.append(format("span", "paper-venue", venue));
    for (const a of pub.querySelectorAll("h3 a, .pub-links a")) {
      const link = a.cloneNode(false);
      const label = a === title ? "Paper" : a.textContent.trim().replace(/^./, ch => ch.toUpperCase());
      link.title = title.textContent;
      link.setAttribute("aria-label", label + " — " + title.textContent);
      link.textContent = label;
      citation.append(link);
    }
    return citation;
  }

  function paperSource(reference, url) {
    const source = format("a", "", reference);
    source.href = url;
    source.target = "_blank";
    source.rel = "noreferrer";
    return source;
  }

  function comparisonTable(description, reference, url, columns, rows) {
    const table = format("table", "paper-results");
    table.createCaption().append(description + " ", paperSource(reference, url));
    const head = table.createTHead().insertRow();
    for (const [name, role] of columns) {
      const th = format("th", "", name);
      th.scope = "col";
      if (role) th.append(format("span", "", role));
      head.append(th);
    }
    const body = table.createTBody();
    for (const [name, ...scores] of rows) {
      const row = body.insertRow();
      const th = format("th", "", name);
      th.scope = "row";
      row.append(th);
      for (const value of scores) row.insertCell().textContent = value;
    }
    return table;
  }

  function studyDetails({ pdf, notes, results }) {
    const view = format("div", "paper-comparison");
    const explanation = format("div", "paper-example");
    const link = page => pdf + "#page=" + page;
    for (const [copy, reference, page] of notes) {
      const paragraph = format("p", "", copy);
      if (reference) paragraph.append(" ", paperSource(reference, link(page)));
      explanation.append(paragraph);
    }
    const { caption, source, page, columns, rows } = results;
    view.append(explanation, comparisonTable(caption, source, link(page), columns, rows));
    return view;
  }

  function details({ pub, title, story }) {
    const heading = format("h3", "", title);
    heading.id = "paper-zoom-title";
    const credit = byline(pub);
    zoom.replaceChildren(artwork(story), heading, credit);
    if (/[*^]/.test(credit.textContent)) {
      zoom.append(format("p", "paper-note", "* Co-first authors.  ^ Co-corresponding authors."));
    }
    zoom.append(links(pub), studyDetails(story));
    modal.showModal();
    modal.scrollTop = 0;
  }

  let current = 0;
  const slides = entries.map((entry, index) => {
    const {id, pub, title, story} = entry;
    const slide = format("article", "paper-slide");
    slide.dataset.paper = id;
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (index + 1) + " of " + count);
    const preview = format("button", "paper-preview");
    preview.type = "button";
    const action = "View illustration, results and citation";
    preview.title = action;
    preview.setAttribute("aria-label", action + " for " + title);
    preview.setAttribute("aria-haspopup", "dialog");
    preview.setAttribute("aria-description", story.alt);
    preview.append(artwork(story));
    const hint = format("span", "zoom-hint", "⤢");
    hint.setAttribute("aria-hidden", "true");
    preview.append(hint);
    preview.addEventListener("click", () => details(entry));
    const body = format("div", "paper-body");
    const heading = format("h3", "paper-title");
    // Keep terms such as “Open-Vocabulary” together without changing the title text.
    for (const word of title.split(/(\s+)/)) {
      heading.append(word.includes("-") ? format("span", "", word) : word);
    }
    const description = format("div", "paper-description");
    description.append(
      format("em", "paper-question", story.question),
      format("p", "paper-summary", story.summary)
    );
    const meta = format("div", "paper-meta");
    meta.append(byline(pub), links(pub));
    body.append(heading, meta);
    slide.append(body, preview, description);
    deck.append(slide);
    return slide;
  });

  function show(next) {
    current = wrap(next);
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-current", i === current);
      slide.inert = i !== current;
      slide.setAttribute("aria-hidden", String(i !== current));
    });
    counter.textContent = (current + 1) + " / " + count;
    status.textContent = "Paper " + (current + 1) + " of " + count + ". " + entries[current].title;
  }
  controls.hidden = count < 2;
  for (const button of controls.querySelectorAll("button")) {
    button.addEventListener("click", () => show(current + Number(button.dataset.step)));
  }
  modal.querySelector(".paper-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.close();
  });
  section.addEventListener("keydown", event => {
    if (modal.open || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const keys = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: count - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const focused = [...slides[current].querySelectorAll("button,a")].indexOf(document.activeElement);
    show(keys[event.key]);
    if (focused >= 0) slides[current].querySelectorAll("button,a")[focused].focus({preventScroll:true});
  });

  // Leave vertical scrolling and pinch zoom to the browser.
  let start = null;
  let swiped = false;
  deck.addEventListener("pointerdown", e => {
    swiped = false;
    start = e.isPrimary && e.pointerType !== "mouse" ? {id:e.pointerId, x:e.clientX, y:e.clientY} : null;
  });
  deck.addEventListener("pointercancel", () => { start = null; });
  deck.addEventListener("pointerup", e => {
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 36 || Math.abs(dx) < 1.45 * Math.abs(dy)) return;
    swiped = true;
    show(current + (dx < 0 ? 1 : -1));
  });
  deck.addEventListener("click", e => {
    if (!swiped || e.detail === 0) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    swiped = false;
  }, true);
  // Randomize the opening slide only. Direct links still select a specific paper.
  function openingIndex() {
    if (count === 1) return 0;
    const requested = new URLSearchParams(location.search).get("paper");
    const target = entries.findIndex(entry => entry.id === requested);
    if (target >= 0) return target;

    const key = "mail.lastOpeningPaper";
    try {
      const previous = localStorage.getItem(key);
      const choices = entries.filter(entry => entry.id !== previous);
      const pick = choices[Math.floor(Math.random() * choices.length)];
      localStorage.setItem(key, pick.id);
      return entries.indexOf(pick);
    } catch {
      // Random selection still works if browser storage is unavailable.
      return Math.floor(Math.random() * count);
    }
  }
  show(openingIndex());
  section.classList.add("js");
  section.hidden = false;
})();
