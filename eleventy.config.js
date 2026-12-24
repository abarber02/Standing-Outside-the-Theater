module.exports = function (config) {
  config.addPassthroughCopy("src/style.css");
  config.addFilter("day", d => new Date(d).toLocaleDateString("en-US", {timeZone:"UTC", dateStyle:"long"}));
  return { dir: { input: "src", output: "_site" } };
};
