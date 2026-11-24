"use strict";

// Adapted from Code B in the Part 2 day-by-day plan.
const data = window.DECOUPLING;
const width = 960;
const height = 620;
const margin = { top: 36, right: 160, bottom: 70, left: 86 };
const plotSize = height - margin.top - margin.bottom;
const points = data.sectors.flatMap(sector => sector.series);
const domain = d3.extent(points.flatMap(point => [point.gva_index, point.ghg_index]));
const x = d3.scaleLinear(domain, [margin.left, margin.left + plotSize]).nice();
const y = d3.scaleLinear(x.domain(), [height - margin.bottom, margin.top]);

const svg = d3.select("#chart").append("svg")
  .attr("viewBox", `0 0 ${width} ${height}`)
  .attr("role", "img")
  .attr("aria-label", "Value added and greenhouse gas emissions indices by sector");

svg.append("g")
  .attr("transform", `translate(0,${y.range()[0]})`)
  .call(d3.axisBottom(x).ticks(8));
svg.append("g")
  .attr("transform", `translate(${margin.left},0)`)
  .call(d3.axisLeft(y).ticks(8));
