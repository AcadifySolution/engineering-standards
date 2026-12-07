#!/usr/bin/env node
// Check repository-local Markdown links. External pages are intentionally not fetched.
const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('markdown-it');
const markdown = new MarkdownIt({ html: true });

function headingIds(tokens) {
  const counts = new Map();
  const ids = new Set();
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'heading_open') continue;
    const inline = tokens[i + 1];
    const text = (inline.children || [])
      .filter((child) => ['text', 'code_inline', 'image'].includes(child.type))
      .map((child) => child.content)
      .join('');
    const base = text.toLowerCase().trim().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '').replace(/\s/g, '-');
    const count = counts.get(base) || 0;
    counts.set(base, count + 1);
    ids.add(count ? `${base}-${count}` : base);
  }
  return ids;
}

function checkDocument(source, root) {
  const errors = [];
  const tokens = markdown.parse(fs.readFileSync(source, 'utf8'), {});
  const links = tokens.flatMap((token) => token.children || [])
    .filter((token) => token.type === 'link_open')
    .map((token) => token.attrGet('href'));
  for (const link of links) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|\/)/i.test(link)) continue;
    let targetPath, fragment;
    try {
      const [location, rawFragment] = link.split('#', 2);
      targetPath = decodeURIComponent(location.split('?', 1)[0]);
      fragment = rawFragment === undefined ? undefined : decodeURIComponent(rawFragment);
    } catch {
      errors.push(`${path.relative(root, source)}: malformed link ${link}`);
      continue;
    }
    let target = targetPath ? path.resolve(path.dirname(source), targetPath) : source;
    if (!fs.existsSync(target)) {
      errors.push(`${path.relative(root, source)}: missing path ${link}`);
      continue;
    }
    if (fs.statSync(target).isDirectory()) {
      const readme = ['README.md', 'readme.md'].map((name) => path.join(target, name))
        .find((candidate) => fs.existsSync(candidate));
      if (readme) target = readme;
      else if (fragment) {
        errors.push(`${path.relative(root, source)}: directory has no README for ${link}`);
        continue;
      }
    }
    if (fragment && /\.md$/i.test(target)) {
      const ids = headingIds(markdown.parse(fs.readFileSync(target, 'utf8'), {}));
      if (!ids.has(fragment)) errors.push(`${path.relative(root, source)}: missing anchor ${link}`);
    }
  }
  return errors;
}

function markdownFiles(root) {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && !['node_modules', '.git', '.superpowers'].includes(entry.name)) {
        walk(path.join(dir, entry.name));
      } else if (entry.isFile() && /\.md$/i.test(entry.name)) files.push(path.join(dir, entry.name));
    }
  }
  walk(root);
  return files;
}

if (require.main === module) {
  const root = path.resolve(process.argv[2] || '.');
  const files = markdownFiles(root);
  const errors = files.flatMap((file) => checkDocument(file, root));
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`Checked local links in ${files.length} Markdown files.`);
}
module.exports = { checkDocument, headingIds, markdownFiles };
