
module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"admin": "admin"});
  eleventyConfig.addPassthroughCopy({"styles.css": "styles.css"});
  eleventyConfig.addPassthroughCopy({"scripts.js": "scripts.js"});
  eleventyConfig.addPassthroughCopy({"images": "images"});
  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    passthroughFileCopy: true
  };
};
