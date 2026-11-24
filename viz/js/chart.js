(() => {
  "use strict";

  // Scales, zones and reference lines adapted from Code B in the Part 2 plan.
  const data = window.DECOUPLING;
  const sectors = data.sectors.map(sector => ({
    ...sector,
    series: sector.series.slice().sort((a, b) => a.year - b.year)
  }));
  const { base_year: baseYear, last_year: lastYear } = data.meta;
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

  // Equal domains and equal plot dimensions give a 45 degree equality line.
  const x = d3.scaleLinear([minimum - padding, maximum + padding], [left, right]).nice(7);
  const y = d3.scaleLinear(x.domain(), [bottom, top]);
  const [low, high] = x.domain();
  const colors = ["#0072B2", "#009E73", "#D55E00", "#E69F00"];
  const dashPatterns = [null, "7 3", "2 3", "9 3 2 3"];
  const defaultHighlights = sectors.filter(sector => sector.highlight).slice(0, colors.length);
  const highlights = new Map(defaultHighlights.map((sector, index) => [sector.id, index]));
  const pathFor = d3.line().x(point => x(point.gva_index)).y(point => y(point.ghg_index));

  const svg = d3.select("#chart").append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "Connected scatterplot of value added and greenhouse gas emissions indices by Irish sector");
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
    { name: "absolute", corners: [[100, low], [high, low], [high, 100], [100, 100]] },
    { name: "relative", corners: [[100, 100], [high, 100], [high, high]] }
  ]).join("polygon")
    .attr("class", zone => `zone ${zone.name}`)
    .attr("points", zone => zone.corners.map(([a, b]) => `${x(a)},${y(b)}`).join(" "));

  const ticks = [...new Set([...x.ticks(7), indexBase])].sort(d3.ascending);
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
  if (relativeRoom >= relativeLabel.node().getComputedTextLength() + 24) {
    relativeLabel.attr("y", y(indexBase) - Math.min(28, (relativeRoom - relativeLabel.node().getComputedTextLength()) / 2));
  } else {
    relativeLabel.attr("x", labelX).attr("y", y(indexBase) - 8).attr("text-anchor", "start");
  }

  const axes = svg.append("g").attr("class", "axes").attr("aria-hidden", "true");
  axes.append("g").attr("transform", `translate(0,${bottom})`).call(d3.axisBottom(x).tickValues(ticks));
  axes.append("g").attr("transform", `translate(${left},0)`).call(d3.axisLeft(y).tickValues(ticks));
  axes.append("text").attr("class", "axis-title").attr("x", (left + right) / 2).attr("y", height - 14)
    .text(`Value added index (${baseYear} = 100)`);
  axes.append("text").attr("class", "axis-title")
    .attr("transform", `translate(22,${(top + bottom) / 2}) rotate(-90)`)
    .text(`Greenhouse gas emissions index (${baseYear} = 100)`);

  const seriesLayer = svg.append("g");
  const labelsLayer = svg.append("g").attr("aria-hidden", "true");
  const startLabel = svg.append("text").attr("class", "year-label").attr("aria-hidden", "true")
    .attr("x", x(indexBase) - 8).attr("y", y(indexBase) - 9).attr("text-anchor", "end")
    .text(`${baseYear} start`);

  function layoutLabels(visible) {
    const gap = 34;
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
    const visible = sectors.map(sector => ({
      ...sector,
      series: sector.series.filter(point => point.year <= throughYear)
    })).filter(sector => sector.series.length);

    const groups = seriesLayer.selectAll("g.sector").data(visible, sector => sector.id).join(enter => {
      const group = enter.append("g").attr("class", "sector");
      group.append("path").attr("class", "sector-line");
      group.append("path").attr("class", "direction");
      return group;
    }).sort((a, b) => Number(highlights.has(a.id)) - Number(highlights.has(b.id)));

    groups.each(function (sector) {
      const group = d3.select(this);
      const colorIndex = highlights.get(sector.id);
      const highlighted = colorIndex !== undefined;
      const color = highlighted ? colors[colorIndex] : "#aeb4b9";
      const last = sector.series.at(-1);
      group.attr("data-sector", sector.id).classed("highlighted", highlighted)
        .attr("stroke", color).attr("fill", color);
      group.select(".sector-line").attr("d", pathFor(sector.series))
        .attr("stroke-dasharray", highlighted ? dashPatterns[colorIndex] : null);

      const previous = sector.series.slice(0, -1).reverse()
        .find(point => point.gva_index !== last.gva_index || point.ghg_index !== last.ghg_index);
      group.select(".direction")
        .attr("d", highlighted && previous ? pathFor([previous, last]) : null)
        .attr("marker-end", highlighted && previous ? `url(#direction-${colorIndex})` : null);

      group.selectAll("circle.observation").data(sector.series, point => point.year).join("circle")
        .attr("class", "observation")
        .attr("cx", point => x(point.gva_index)).attr("cy", point => y(point.ghg_index))
        .attr("r", point => point === last && highlighted ? 4.5 : highlighted ? 2.5 : 2);
    });

    const labels = labelsLayer.selectAll("g.end-label").data(layoutLabels(visible), label => label.sector.id)
      .join(enter => {
        const group = enter.append("g").attr("class", "end-label");
        group.append("path").attr("class", "leader");
        group.append("text").attr("class", "end-name");
        return group;
      }).attr("data-sector", label => label.sector.id);
    labels.select(".leader").attr("stroke", label => colors[highlights.get(label.sector.id)])
      .attr("d", label => `M${x(label.point.gva_index) + 5},${y(label.point.ghg_index)} L${right + 10},${label.y} H${labelX - 6}`);
    labels.select(".end-name").attr("x", labelX).attr("y", label => label.y + 4)
      .text(label => `${label.sector.short || label.sector.name} · ${label.point.year}`);
    startLabel.attr("display", throughYear === baseYear ? "none" : null);
  }

  document.querySelector("#data-notice").hidden = data.meta.version !== "mock";
  draw(lastYear);
})();
