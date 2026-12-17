const { rm } = require('node:fs/promises');
const { createRequire } = require('node:module');

const requireFromRemote = createRequire(__filename);
const output = process.env.MF_RSTEST_OUTPUT;

exports.setup = async () => {
  const { rspack } = requireFromRemote('@rspack/core');
  const config = requireFromRemote('./rspack.config.js')({ rstestOutput: output });

  try {
    await new Promise((resolve, reject) => {
      rspack(config, (error, stats) => {
        if (error) reject(error);
        else if (stats.hasErrors()) reject(new Error(stats.toString({ all: false, errors: true })));
        else resolve();
      });
    });
  } catch (error) {
    await exports.teardown();
    throw error;
  }
};

exports.teardown = () => rm(output, { recursive: true, force: true });
