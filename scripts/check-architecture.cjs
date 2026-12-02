const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const files = [];
const emptyDirectories = [];
function collect(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  if (!entries.length) emptyDirectories.push(directory);
  for (const entry of entries) {
    const file = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) collect(file);
    else files.push(file);
  }
}
collect("src");

const sources = files.filter((file) => /\.(ts|tsx|css)$/.test(file));
const pages = sources.filter((file) => file.endsWith("/page.tsx"));
const owners = pages
  .map((file) => path.posix.dirname(file))
  .sort((a, b) => b.length - a.length);
const ownerOf = (file) => owners.find((owner) => file.startsWith(`${owner}/`));
const graph = new Map(sources.map((file) => [file, []]));
const issues = [];
const references = [];
const clientFiles = new Set();
const serverFiles = new Set();
for (const directory of emptyDirectories)
  issues.push(`${directory}: pasta vazia`);
for (const directory of [
  "src/app/components",
  "src/app/hooks",
  "src/app/types",
  "src/app/utils",
  "src/app/services",
  "src/app/constants",
  "src/app/lib",
  "src/app/shared",
  "src/components/shared",
  "src/components/common",
]) {
  if (fs.existsSync(directory))
    issues.push(`${directory}: diretório global fora do proprietário correto`);
}

function addReference(file, value) {
  if (
    ["next/headers", "server-only"].includes(value) ||
    value.startsWith("node:")
  )
    serverFiles.add(file);
  if (!value.startsWith(".") && !value.startsWith("@/")) return;
  const base = value.startsWith("@/")
    ? `src/${value.slice(2)}`
    : path.posix.join(path.posix.dirname(file), value);
  const target = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}/index.ts`,
    `${base}/index.tsx`,
  ].find((candidate) => graph.has(candidate));
  if (!target) {
    issues.push(`${file}: import local não resolvido: ${value}`);
    return;
  }
  graph.get(file).push(target);
  references.push({ from: file, to: target });
  const owner = ownerOf(target);
  if (owner && owner !== ownerOf(file))
    issues.push(`${file}: depende de implementação privada de ${owner}`);
  if (file.startsWith("src/components/") && target.startsWith("src/shared/")) {
    issues.push(`${file}: componente global depende de módulo shared`);
  }
  if (
    (file.startsWith("src/components/") || file.startsWith("src/shared/")) &&
    target.startsWith("src/app/")
  ) {
    issues.push(
      `${file}: implementação global depende da infraestrutura de rotas`,
    );
  }
}

for (const file of sources) {
  const source = fs.readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    if (
      ![
        "src/app/globals.css",
        "src/components/editorial/editorial.css",
      ].includes(file)
    ) {
      issues.push(`${file}: CSS fora da infraestrutura visual compartilhada`);
    }
    for (const match of source.matchAll(/@import\s+["']([^"']+)["']/g))
      addReference(file, match[1]);
    continue;
  }
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  if (/^\s*["']use client["']/.test(source)) clientFiles.add(file);
  let componentCount = 0;
  function visitNode(node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      addReference(file, node.moduleSpecifier.text);
    }
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      addReference(file, node.arguments[0].text);
    }
    if (
      ts.isFunctionDeclaration(node) &&
      node.name &&
      /^[A-Z]/.test(node.name.text)
    )
      componentCount++;
    ts.forEachChild(node, visitNode);
  }
  visitNode(ast);
  if (!file.startsWith("src/components/ui/") && componentCount > 1)
    issues.push(`${file}: mais de um componente React`);
  if (/\/viewmodels?\/|\.viewmodel\./i.test(file))
    issues.push(
      `${file}: ViewModel artificial; prefira hook ou função com responsabilidade explícita`,
    );
}

const roots = sources.filter(
  (file) =>
    /^src\/app\//.test(file) &&
    /\/(page|layout|loading|error|global-error|not-found|route|template|default|sitemap|robots|manifest)\.[^.]+$/.test(
      file,
    ),
);
const reachable = new Set();
const active = new Set();
function visitDependency(file) {
  if (active.has(file)) {
    issues.push(`${file}: dependência circular`);
    return;
  }
  if (reachable.has(file)) return;
  reachable.add(file);
  active.add(file);
  for (const dependency of graph.get(file) ?? []) visitDependency(dependency);
  active.delete(file);
}
for (const root of roots) visitDependency(root);
const unreachable = sources.filter((file) => !reachable.has(file));
for (const file of unreachable)
  issues.push(`${file}: sem consumidor alcançável nas rotas`);

for (const file of sources.filter((file) => file.endsWith("/index.ts"))) {
  const dependencies = new Set();
  const pending = [file];
  while (pending.length) {
    const next = pending.pop();
    if (dependencies.has(next)) continue;
    dependencies.add(next);
    pending.push(...(graph.get(next) ?? []));
  }
  if (
    [...dependencies].some((item) => serverFiles.has(item)) &&
    [...dependencies].some((item) => clientFiles.has(item))
  ) {
    issues.push(
      `${file}: barrel mistura implementações exclusivas de servidor e cliente`,
    );
  }
}

const result = {
  routes: pages.length,
  sourceFiles: sources.length,
  references: references.length,
  unreachable,
  issues,
};
module.exports = result;
if (require.main === module) {
  console.log(JSON.stringify(result, null, 2));
  if (issues.length) process.exitCode = 1;
}
