const lunr = require('lunr');
const fs = require('fs');

// Index aliases separately to keep paragraph text and its relevance scores intact.
const keywords = {
  MHRAC: [111, 112, 113, 114, 115, 116, 117]
};

fetch('https://api.smartcasa.org/paragraphs').then(res => res.json()).then(data => {
  const idx = lunr(function() {
    this.ref('number');
    this.field('text');
    this.field('keywords');
    for (const paragraph of data) {
      const aliases = Object.keys(keywords).filter(keyword =>
        keywords[keyword].includes(Number(paragraph.number))
      );
      this.add({ ...paragraph, keywords: aliases.join(' ') });
    }
  });
  fs.writeFile('lunr-index.json', JSON.stringify(idx), () => {
    console.log('done');
  });
})
