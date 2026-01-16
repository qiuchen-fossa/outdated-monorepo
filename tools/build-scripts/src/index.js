const esbuild = require('esbuild');
const eslint = require('eslint');
const prettier = require('prettier');

const buildConfig = {
  bundle: true,
  minify: true,
  sourcemap: true,
  target: ['es2020'],
};

async function build(entryPoints, outdir) {
  return esbuild.build({
    ...buildConfig,
    entryPoints,
    outdir,
  });
}

module.exports = {
  build,
  buildConfig,
};
