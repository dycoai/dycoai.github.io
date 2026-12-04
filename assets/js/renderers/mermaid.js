/* DyCoAI Mermaid renderer.
   Light mode uses neutral diagrams.
   Dark: monochrome diagrams with the same background as the current page.
   The original Mermaid sources are retained so switching appearance can
   re-render them without reloading the page. */
const blocks = [...document.querySelectorAll('pre[data-mermaid]')];

async function initializeRenderer() {
  // Mermaid replaces the source of each <pre> with SVG. Preserve exactly what
  // Hugo emitted, rather than attempting to recover source from rendered SVG.
  const sources = new Map(blocks.map((block) => [block, block.textContent]));
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const activeMode = () => {
    const override = document.documentElement.dataset.appearance;
    return override === 'dark' || (override !== 'light' && prefersDark.matches)
      ? 'dark' : 'light';
  };

  // MERMAID COMPACT LAYOUT SETTINGS
  // Refine these per-type settings here, not in the notes' Mermaid sources.
  // Keep font sizes/directions unchanged; whitespace is the first tuning lever.
  // Padding must leave room for multi-line labels. See README: Mermaid layout.
  const diagramOptions = {
    startOnLoad: false,
    securityLevel: 'strict',
    flowchart: {
      useMaxWidth: false, // Native size: never stretch a small diagram to fill a note.
      nodeSpacing: 24,    // Gap between nodes sharing a rank.
      rankSpacing: 22,    // Gap between successive ranks.
      padding: 8,         // Internal node padding; retain label breathing room.
      diagramPadding: 6,  // SVG outer padding (also protects arrowheads).
    },
    sequence: {
      useMaxWidth: false,
      diagramMarginX: 12, diagramMarginY: 8,
      actorMargin: 28, width: 110, height: 44,
      boxMargin: 6, boxTextMargin: 4, messageMargin: 22,
      mirrorActors: false, // Avoid repeating the same participant boxes at the bottom.
    },
    class: {
      useMaxWidth: false,
      nodeSpacing: 24, rankSpacing: 30, diagramPadding: 6, padding: 6,
    },
    er: {
      useMaxWidth: false,
      nodeSpacing: 45, rankSpacing: 40, diagramPadding: 6,
      minEntityHeight: 50, entityPadding: 10,
    },
    gantt: {
      useMaxWidth: false,
      barHeight: 18,
      barGap: 8, // Reserve space for outside task labels above the bottom date axis.
      topPadding: 35, titleTopMargin: 12,
    },
  };

  // Mind maps and pie charts have multiple fills, even in the neutral theme.
  // Select label ink per actual fill instead of assuming one color fits all.
  function protectDiagramLabelContrast(svg) {
    const type = svg.getAttribute('aria-roledescription');
    if (!['mindmap', 'pie'].includes(type)) return;
    const luminance = color => {
      const channels = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
      if (!channels || channels.length !== 3) return null;
      const linear = channels.map(channel => {
        const n = channel / 255;
        return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
      });
      return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    };
    svg.querySelectorAll('.mindmap-node').forEach(node => {
      const shape = node.querySelector('.node-bkg,.label-container');
      if (!shape) return;
      const light = luminance(getComputedStyle(shape).fill);
      if (light === null) return;
      const ink = (light + 0.05) / 0.05 >= 1.05 / (light + 0.05) ? '#000000' : '#ffffff';
      node.querySelectorAll('.nodeLabel,.nodeLabel p,.nodeLabel span').forEach(label => {label.style.color = ink;});
    });
    if (type === 'pie') {
      const slices = [...svg.querySelectorAll('path.pieCircle')];
      const labels = [...svg.querySelectorAll('text.slice')];
      slices.forEach((slice, index) => {
        // Opaque segments match their legend swatches and give a reliable
        // contrast calculation in both light and dark chart palettes.
        slice.style.opacity = '1';
        const light = luminance(getComputedStyle(slice).fill);
        if (light !== null && labels[index]) {
          labels[index].style.fill = (light + 0.05) / 0.05 >= 1.05 / (light + 0.05) ? '#000000' : '#ffffff';
        }
      });
    }
  }

  function darkVariables(block) {
    const styles = getComputedStyle(block);
    // `--bg` is the exact page background used by DyCoAI appearance.css.
    const bg = styles.backgroundColor || '#1d1e20';
    const fg = '#ececed';
    const stroke = '#c9c9ce';
    return {
      darkMode: true,
      background: bg,
      mainBkg: bg,
      primaryColor: bg,
      primaryTextColor: fg,
      primaryBorderColor: stroke,
      secondaryColor: bg,
      secondaryTextColor: fg,
      secondaryBorderColor: stroke,
      tertiaryColor: bg,
      tertiaryTextColor: fg,
      tertiaryBorderColor: stroke,
      textColor: fg,
      lineColor: stroke,
      nodeBorder: stroke,
      nodeTextColor: fg,
      edgeLabelBackground: bg,
      // Pie charts need distinct neutral fills; canvas-colored slices erase data.
      pie1: '#73838c', pie2: '#95a3aa', pie3: '#b9c4ca',
      pie4: '#85959e', pie5: '#a7b4bb', pie6: '#d4dde2',
      pie7: '#7d8f96', pie8: '#9cabb2', pie9: '#c1cdd2',
      pie10: '#879ba4', pie11: '#b0bec4', pie12: '#e0e6e9',
      pieStrokeColor: stroke, pieOuterStrokeColor: stroke,
      pieSectionTextColor: '#000000', pieLegendTextColor: fg, pieTitleTextColor: fg,
      pieOpacity: '1',
      // Sequence diagrams: participants, arrows, loops, notes and numbering.
      actorBkg: bg,
      actorBorder: stroke,
      actorTextColor: fg,
      actorLineColor: stroke,
      signalColor: stroke,
      signalTextColor: fg,
      labelBoxBkgColor: bg,
      labelBoxBorderColor: stroke,
      labelTextColor: fg,
      loopTextColor: fg,
      noteBkgColor: bg,
      noteTextColor: fg,
      noteBorderColor: stroke,
      activationBkgColor: bg,
      activationBorderColor: stroke,
      sequenceNumberColor: fg,
      // Other supported scientific diagram types.
      sectionBkgColor: bg,
      altSectionBkgColor: bg,
      sectionBkgColor2: bg,
      gridColor: stroke,
      taskBkgColor: bg,
      taskBorderColor: stroke,
      taskTextColor: fg,
      taskTextOutsideColor: fg,
      taskTextLightColor: fg,
      taskTextDarkColor: fg,
      stateBkg: bg,
      stateLabelColor: fg,
      compositeBackground: bg,
      transitionColor: stroke,
    };
  }

  try {
    await document.fonts.ready;
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs');
    let renderedMode = null;
    let running = false;
    let rerenderRequested = false;

    async function renderCurrentAppearance() {
      // Serialize rerenders: a rapid series of toggle clicks must not let an
      // older SVG overwrite diagrams generated for the latest selected mode.
      if (running) { rerenderRequested = true; return; }
      running = true;
      try {
        while (renderedMode !== activeMode()) {
          const mode = activeMode();
          for (const block of sources.keys()) if (!block.isConnected) sources.delete(block);
          for (const block of blocks) {
            if (!block.isConnected) continue;
            // Each diagram uses its own reading or writing-block surface.
            if (!sources.has(block)) sources.set(block, block.textContent);
            mermaid.initialize({
              ...diagramOptions,
              theme: mode === 'dark' ? 'base' : 'neutral',
              ...(mode === 'dark' ? { themeVariables: darkVariables(block) } : {}),
            });
            block.textContent = sources.get(block);
            block.removeAttribute('data-processed');
            await mermaid.run({ nodes: [block] });
            // Some families emit width="100%" even with useMaxWidth:false.
            // Give them native dimensions so narrow notes scroll instead of
            // shrinking centered labels or letting text collide with boxes.
            const svg = block.querySelector('svg');
            if (svg) protectDiagramLabelContrast(svg);
            document.dispatchEvent(new CustomEvent('dycoai:mermaid-rendered', {detail: block}));
            const box = svg?.viewBox.baseVal;
            if (box?.width > 0 && box.height > 0) {
              svg.style.width = `${box.width}px`;
              svg.style.height = `${box.height}px`;
              svg.style.maxWidth = 'none';
            }
          }
          renderedMode = mode;
        }
      } catch (error) {
        console.warn('Mermaid rendering is unavailable:', error);
      } finally {
        running = false;
        if (rerenderRequested) {rerenderRequested = false; renderedMode = null; await renderCurrentAppearance();}
      }
    }

    document.addEventListener('dycoai:appearance', renderCurrentAppearance);
    document.addEventListener('dycoai:surface', () => { renderedMode = null; void renderCurrentAppearance(); });
    document.addEventListener('dycoai:mode', () => { renderedMode = null; void renderCurrentAppearance(); });
    prefersDark.addEventListener('change', () => {
      // A saved preference takes precedence over changes to the OS preference.
      if (!['light', 'dark'].includes(document.documentElement.dataset.appearance)) {
        void renderCurrentAppearance();
      }
    });
    await renderCurrentAppearance();
    return async () => { renderedMode = null; await renderCurrentAppearance(); };
  } catch (error) {
    console.warn('Mermaid loading is unavailable:', error);
  }
}

// Search and inline previews can add diagrams on pages that initially had none.
let rendererPromise;
let injectionQueue = Promise.resolve();
window.DycoaiRenderMermaid = root => {
  injectionQueue = injectionQueue.catch(() => {}).then(async () => {
    if (!root?.isConnected) return;
    // Drop detached search results; preserve the current page's diagrams.
    for (let i = blocks.length - 1; i >= 0; i--) {
      if (!blocks[i].isConnected) blocks.splice(i, 1);
    }
    root.querySelectorAll('pre[data-mermaid]').forEach(block => {
      if (!blocks.includes(block)) blocks.push(block);
    });
    if (!rendererPromise) rendererPromise = initializeRenderer();
    const render = await rendererPromise;
    if (render) await render();
  });
  return injectionQueue;
};
if (blocks.length) rendererPromise = initializeRenderer();
