(() => {
  "use strict";

  // Scales, zones and reference lines adapted from Code B in the Part 2 plan.
  const data = window.DECOUPLING;
  const { base_year: baseYear, last_year: lastYear } = data?.meta ?? {};
  if (!Array.isArray(data?.sectors) || !data.sectors.length ||
      !Number.isInteger(baseYear) || !Number.isInteger(lastYear) || lastYear < baseYear) {
    document.querySelector("#data-error").hidden = false;
    return;
  }

  const sectors = data.sectors.map(sector => ({
    ...sector,
    series: (sector.series ?? []).filter(point => Number.isInteger(point.year) &&
      point.year >= baseYear && point.year <= lastYear &&
      Number.isFinite(point.gva_index) && Number.isFinite(point.ghg_index))
      .sort((a, b) => a.year - b.year)
  })).filter(sector => sector.series.length);
  if (!sectors.length) {
    document.querySelector("#data-error").hidden = false;
    return;
  }

  const indexBase = 100;
  const points = sectors.flatMap(sector => sector.series);
  const values = points.flatMap(point => [point.gva_index, point.ghg_index]);
  const maximum = Math.max(indexBase * 1.05, d3.max(values));
  const minimum = Math.min(indexBase * 0.95, d3.min(values));
  const padding = (maximum - minimum) * 0.04;

  const width = 960;
  const height = 620;
  const left = 82;
  const top = 28;
  const bottom = 554;
  const right = left + bottom - top;
  const labelX = right + 30;

  // A wide positive range can crowd paths near 100. Use the same scale and
  // domain on both axes so the equality line stays at 45 degrees.
  const logarithmic = minimum > 0 && maximum / minimum >= 8;
  const x = logarithmic
    ? d3.scaleLog([minimum / 1.1, maximum * 1.1], [left, right])
    : d3.scaleLinear([minimum - padding, maximum + padding], [left, right]).nice(7);
  const y = x.copy().range([bottom, top]);
  const [low, high] = x.domain();
  const colors = ["#0072B2", "#009E73", "#D55E00", "#E69F00"];
  const dashPatterns = [null, "7 3", "2 3", "9 3 2 3"];
  const proposed = sectors.filter(sector => sector.highlight);
  const defaultHighlights = (proposed.length ? proposed : sectors.slice().sort((a, b) =>
    (b.ghg_share_last_year ?? 0) - (a.ghg_share_last_year ?? 0))).slice(0, colors.length);
  const highlights = new Map();
  const focusYears = new Map();
  const format = new Intl.NumberFormat("en-IE", { maximumFractionDigits: 2 });
  const percentage = new Intl.NumberFormat("en-IE", { maximumFractionDigits: 2, signDisplay: "exceptZero" });
  const slider = document.querySelector("#year");
  const yearOutput = document.querySelector("#selected-year");
  const tip = document.querySelector("#tip");
  const announcement = document.querySelector("#announcement");
  const pathFor = d3.line().x(point => x(point.gva_index)).y(point => y(point.ghg_index));

  document.querySelector("#visualisation").hidden = false;
  const svg = d3.select("#chart").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "group")
    .attr("aria-label", "Connected scatterplot of value added and greenhouse gas emissions indices by sector")
    .attr("aria-describedby", "interaction-help");
  const defs = svg.append("defs");
  defs.selectAll("marker").data(colors).join("marker")
    .attr("id", (_, index) => `direction-${index}`)
    .attr("viewBox", "0 0 10 10")
    .attr("refX", 10)
    .attr("refY", 5)
    .attr("markerWidth", 10)
    .attr("markerHeight", 10)
    .attr("markerUnits", "userSpaceOnUse")
    .attr("orient", "auto")
    .append("path").attr("d", "M0,0 L10,5 L0,10 Z").attr("fill", color => color);

  const zones = svg.append("g").attr("aria-hidden", "true");
  zones.selectAll("polygon").data([
    { name: "absolute", corners: [[indexBase, low], [high, low], [high, indexBase], [indexBase, indexBase]] },
    { name: "relative", corners: [[indexBase, indexBase], [high, indexBase], [high, high]] }
  ]).join("polygon")
    .attr("class", zone => `zone ${zone.name}`)
    .attr("points", zone => zone.corners.map(([a, b]) => `${x(a)},${y(b)}`).join(" "));

  const logTicks = logarithmic ? d3.range(Math.floor(Math.log10(low)), Math.ceil(Math.log10(high)))
    .flatMap(power => [1, 1.5, 2, 3, 5, 7].map(step => step * 10 ** power))
    .filter(tick => tick >= low && tick <= high) : [];
  const ticks = (logarithmic ? logTicks : x.ticks(7)).filter(tick => Math.abs(x(tick) - x(indexBase)) >= 32)
    .concat(indexBase).sort(d3.ascending);
  svg.append("g").attr("class", "grid").attr("transform", `translate(0,${bottom})`)
    .call(d3.axisBottom(x).tickValues(ticks).tickSize(top - bottom).tickFormat(() => ""));
  svg.append("g").attr("class", "grid").attr("transform", `translate(${left},0)`)
    .call(d3.axisLeft(y).tickValues(ticks).tickSize(left - right).tickFormat(() => ""));

  const references = svg.append("g").attr("aria-hidden", "true");
  references.append("line").attr("class", "diagonal")
    .attr("x1", x(low)).attr("x2", x(high)).attr("y1", y(low)).attr("y2", y(high));
  references.append("line").attr("class", "baseline")
    .attr("x1", left).attr("x2", right).attr("y1", y(indexBase)).attr("y2", y(indexBase));
  references.append("text").attr("class", "reference-label")
    .attr("transform", `translate(${right - 12},${top + 5}) rotate(-45)`)
    .attr("text-anchor", "end").text("Emissions grow as fast as output");
  references.append("text").attr("class", "reference-label")
    .attr("x", left + 8).attr("y", y(indexBase) + 16).text("Emissions unchanged");
  references.append("text").attr("class", "zone-label")
    .attr("x", right - 10).attr("y", bottom - 12).attr("text-anchor", "end")
    .text("Absolute decoupling");
  const relativeLabel = references.append("text").attr("class", "zone-label")
    .attr("x", right - 12).attr("text-anchor", "end").text("Relative decoupling");
  // Keep the label within the wedge even when growth occupies little of the domain.
  const relativeRoom = right - x(indexBase);
  const relativeTextWidth = relativeLabel.node().getComputedTextLength();
  const labelOffset = Math.max(4, Math.min(logarithmic ? 128 : 28, (relativeRoom - relativeTextWidth) / 2));
  relativeLabel.attr("y", y(indexBase) - labelOffset);

  const axes = svg.append("g").attr("class", "axes").attr("aria-hidden", "true");
  axes.append("g").attr("transform", `translate(0,${bottom})`).call(d3.axisBottom(x).tickValues(ticks).tickFormat(tick => format.format(tick)));
  axes.append("g").attr("transform", `translate(${left},0)`).call(d3.axisLeft(y).tickValues(ticks).tickFormat(tick => format.format(tick)));
  const indexLabel = `(${baseYear} = 100${logarithmic ? ", log scale" : ""})`;
  axes.append("text").attr("class", "axis-title").attr("x", (left + right) / 2).attr("y", height - 14)
    .text(`Value added index ${indexLabel}`);
  axes.append("text").attr("class", "axis-title")
    .attr("transform", `translate(22,${(top + bottom) / 2}) rotate(-90)`)
    .text(`Greenhouse gas emissions index ${indexLabel}`);

  const seriesLayer = svg.append("g");
  const labelsLayer = svg.append("g").attr("aria-hidden", "true");
  svg.append("text").attr("class", "year-label").attr("aria-hidden", "true")
    .attr("x", x(indexBase) - 8).attr("y", y(indexBase) - 9).attr("text-anchor", "end")
    .text(`${baseYear} start`);

  function outcome(point) {
    if (point.year === baseYear) return "Base year";
    if (point.gva_index <= indexBase) return "Value added did not grow";
    if (point.ghg_index < indexBase) return "Absolute decoupling";
    if (point.ghg_index === indexBase) return "Emissions unchanged";
    return point.ghg_index < point.gva_index ? "Relative decoupling" : "No decoupling";
  }

  function annotation(point) {
    return `Value added ${percentage.format(point.gva_index - indexBase)}%, emissions ${percentage.format(point.ghg_index - indexBase)}%`;
  }

  function annotatedSectors(labels, year) {
    if (year === baseYear) return new Set();
    // Where available, annotate one highlighted endpoint for each plotted outcome.
    const candidates = labels.filter(label => label.point.year === year);
    const chosen = ["Absolute decoupling", "Relative decoupling", "No decoupling", "Value added did not grow"]
      .map(status => candidates.find(label => outcome(label.point) === status)).filter(Boolean);
    chosen.splice(3);
    for (const label of candidates) {
      if (chosen.length >= 2) break;
      if (!chosen.includes(label)) chosen.push(label);
    }
    return new Set(chosen.map(label => label.sector.id));
  }

  function layoutLabels(visible) {
    const gap = 41;
    const labels = visible.filter(sector => highlights.has(sector.id))
      .map(sector => ({ sector, point: sector.series.at(-1) }))
      .sort((a, b) => y(a.point.ghg_index) - y(b.point.ghg_index));
    let next = top + 12;
    for (const label of labels) {
      label.y = Math.max(next, y(label.point.ghg_index));
      next = label.y + gap;
    }
    // Move the lowest labels back up if the forward pass reaches the bottom.
    let limit = bottom - 12;
    for (const label of labels.slice().reverse()) {
      label.y = Math.min(label.y, limit);
      limit = label.y - gap;
    }
    return labels;
  }

  function draw(throughYear) {
    yearOutput.value = throughYear;
    slider.setAttribute("aria-valuetext", `Through ${throughYear}`);
    if (data.meta.version !== "mock") {
      const current = sectors.flatMap(sector => sector.series.filter(point => point.year === throughYear));
      const absolute = current.filter(point => outcome(point) === "Absolute decoupling").length;
      document.querySelector("#headline").textContent = throughYear === baseYear
        ? `${baseYear} is the starting point for all ${current.length} sectors`
        : `By ${throughYear}, ${absolute} of ${current.length} sectors grew while cutting emissions`;
    }
    const visible = sectors.map(sector => ({
      ...sector,
      series: sector.series.filter(point => point.year <= throughYear)
    })).filter(sector => sector.series.length);

    const groups = seriesLayer.selectAll("g.sector").data(visible, sector => sector.id).join(enter => {
      const group = enter.append("g").attr("class", "sector");
      group.append("path").attr("class", "sector-line");
      group.append("path").attr("class", "direction");
      group.append("path").attr("class", "path-hit");
      return group;
    }).sort((a, b) => Number(highlights.has(a.id)) - Number(highlights.has(b.id)));

    groups.each(function (sector) {
      const group = d3.select(this);
      const colorIndex = highlights.get(sector.id);
      const highlighted = colorIndex !== undefined;
      const color = highlighted ? colors[colorIndex] : "#aeb4b9";
      const last = sector.series.at(-1);
      const focusYear = sector.series.find(point => point.year === focusYears.get(sector.id))?.year ?? last.year;
      group.attr("data-sector", sector.id).classed("highlighted", highlighted)
        .attr("stroke", color).attr("fill", color);
      const trajectory = pathFor(sector.series);
      group.select(".sector-line").attr("d", trajectory)
        .attr("stroke-dasharray", highlighted ? dashPatterns[colorIndex] : null);
      group.select(".path-hit").attr("d", trajectory).on("click", () => toggleHighlight(sector));

      const previous = sector.series.slice(0, -1).reverse()
        .find(point => point.gva_index !== last.gva_index || point.ghg_index !== last.ghg_index);
      group.select(".direction")
        .attr("d", highlighted && previous ? pathFor([previous, last]) : null)
        .attr("marker-end", highlighted && previous ? `url(#direction-${colorIndex})` : null);

      group.selectAll("circle.observation").data(sector.series, point => point.year).join("circle")
        .attr("class", "observation")
        .attr("cx", point => x(point.gva_index)).attr("cy", point => y(point.ghg_index))
        .attr("r", point => point === last && highlighted ? 4.5 : highlighted ? 2.5 : 2);

      const targets = group.selectAll("circle.hit-point").data(sector.series, point => point.year).join("circle")
        .attr("class", "hit-point").attr("role", "button")
        .attr("r", 10).attr("data-year", point => point.year)
        .attr("cx", point => x(point.gva_index)).attr("cy", point => y(point.ghg_index))
        .attr("tabindex", point => point.year === focusYear ? 0 : -1)
        .attr("aria-pressed", highlighted)
        .attr("aria-label", point => pointLabel(sector, point))
        .on("pointerenter pointermove", (event, point) => showTip(sector, point, event.clientX, event.clientY))
        .on("pointerleave blur", hideTip)
        .on("focus", function (_, point) {
          const bounds = this.getBoundingClientRect();
          showTip(sector, point, bounds.right, bounds.top + bounds.height / 2);
        })
        .on("click", (_, point) => toggleHighlight(sector, point.year));
      targets.on("keydown", (event, point) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleHighlight(sector, point.year, true);
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          const offset = event.key === "ArrowLeft" ? -1 : 1;
          const next = sector.series[sector.series.indexOf(point) + offset];
          if (next) {
            focusYears.set(sector.id, next.year);
            targets.attr("tabindex", entry => entry === next ? 0 : -1);
            targets.filter(entry => entry === next).node().focus();
          }
        }
      });
    });

    const positioned = layoutLabels(visible);
    const annotated = annotatedSectors(positioned, throughYear);
    const labels = labelsLayer.selectAll("g.end-label").data(positioned, label => label.sector.id)
      .join(enter => {
        const group = enter.append("g").attr("class", "end-label");
        group.append("path").attr("class", "leader");
        group.append("text").attr("class", "end-name");
        group.append("text").attr("class", "annotation");
        return group;
      }).attr("data-sector", label => label.sector.id);
    labels.select(".leader").attr("stroke", label => colors[highlights.get(label.sector.id)])
      .attr("d", label => `M${x(label.point.gva_index) + 5},${y(label.point.ghg_index)} L${right + 10},${label.y} H${labelX - 6}`);
    labels.select(".end-name").attr("x", labelX).attr("y", label => label.y + 4)
      .text(label => `${label.sector.short || label.sector.name} · ${label.point.year}`);
    labels.select(".annotation").attr("x", labelX).attr("y", label => label.y + 23)
      .text(label => annotated.has(label.sector.id) ? annotation(label.point) : "");
  }

  function pointLabel(sector, point) {
    const tonnes = Number.isFinite(point.ghg_value) ? `${format.format(point.ghg_value)} tonnes CO₂e` : "emissions total unavailable";
    return `${sector.name || sector.short}, ${point.year}. Value added index ${format.format(point.gva_index)}. ` +
      `Emissions index ${format.format(point.ghg_index)}, ${tonnes}. ${outcome(point)}.`;
  }

  function showTip(sector, point, clientX, clientY) {
    document.querySelector("#tip-heading").textContent = `${sector.name || sector.short} · ${point.year}`;
    document.querySelector("#tip-gva").textContent = format.format(point.gva_index);
    document.querySelector("#tip-ghg").textContent = format.format(point.ghg_index);
    document.querySelector("#tip-tonnes").textContent = Number.isFinite(point.ghg_value)
      ? format.format(point.ghg_value / 1000) : "Unavailable";
    document.querySelector("#tip-value-added").textContent = Number.isFinite(point.gva_value)
      ? format.format(point.gva_value) : "Unavailable";
    document.querySelector("#tip-status").textContent = outcome(point);
    tip.hidden = false;
    const gap = 14;
    const left = clientX + gap + tip.offsetWidth <= window.innerWidth
      ? clientX + gap : clientX - gap - tip.offsetWidth;
    const top = clientY + gap + tip.offsetHeight <= window.innerHeight
      ? clientY + gap : clientY - gap - tip.offsetHeight;
    tip.style.left = `${Math.max(6, left)}px`;
    tip.style.top = `${Math.max(6, top)}px`;
  }

  function hideTip() {
    tip.hidden = true;
  }

  function toggleHighlight(sector, year, restoreFocus = false) {
    hideTip();
    if (year !== undefined) focusYears.set(sector.id, year);
    if (highlights.has(sector.id)) {
      highlights.delete(sector.id);
    } else {
      // Reuse the earliest highlight's colour if all four colours are in use.
      if (highlights.size === colors.length) highlights.delete(highlights.keys().next().value);
      const occupied = [...highlights.values()];
      highlights.set(sector.id, colors.findIndex((_, index) => !occupied.includes(index)));
    }
    announcement.textContent = `${sector.short || sector.name} ${highlights.has(sector.id) ? "highlighted" : "highlight removed"}.`;
    draw(Number(slider.value));
    if (restoreFocus) {
      const target = seriesLayer.selectAll(".sector").filter(item => item.id === sector.id)
        .selectAll(".hit-point").filter(point => point.year === year).node();
      target.focus();
      const bounds = target.getBoundingClientRect();
      showTip(sector, sector.series.find(point => point.year === year), bounds.right, bounds.top + bounds.height / 2);
    }
  }

  function reset() {
    hideTip();
    highlights.clear();
    focusYears.clear();
    defaultHighlights.forEach((sector, index) => highlights.set(sector.id, index));
    slider.value = lastYear;
    draw(lastYear);
  }

  const mock = data.meta.version === "mock";
  document.querySelector("#data-notice").hidden = !mock;
  const sectorLabel = mock ? "illustrative sector" : data.meta.sector_level || "NACE section";
  document.querySelector("#subtitle").textContent =
    `Gross value added (constant prices) and greenhouse gas emissions by ${sectorLabel}, ${baseYear}–${lastYear}. Both indices start at 100.`;

  const source = document.querySelector("#source");
  if (mock) {
    source.textContent = "Source: Synthetic data. Planned sources: CSO EAA17 and NA033.";
  } else {
    const accessed = data.meta.accessed_date || data.meta.accessed;
    const date = accessed ? ` · Accessed ${accessed}` : data.meta.generated ? ` · Exported ${data.meta.generated}` : "";
    source.textContent = `Sources: CSO EAA17 and NA033${date}.`;
  }

  slider.min = baseYear;
  slider.max = lastYear;
  slider.step = 1;
  slider.addEventListener("input", () => {
    hideTip();
    focusYears.clear();
    draw(Number(slider.value));
  });
  document.querySelector("#reset").addEventListener("click", () => {
    reset();
    announcement.textContent = `Reset to ${lastYear} and restored the original highlights.`;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideTip();
  });
  document.addEventListener("scroll", hideTip, { capture: true, passive: true });
  reset();
})();
