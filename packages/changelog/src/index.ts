import conventionalChangelog from './utils/conventional-changelog';
import recommendedBumpOpts from './utils/conventional-recommended-bump';
import gitRawCommitsOpts from './utils/git-raw-commit'; // 格式化 git log 信息
import parserOpts from './utils/parserOpts'; // 解析流
import writerOpts from './utils/writerOpts'; // 输出流

// conventional-changelog v7 形态
const legacyPreset = {
  conventionalChangelog,
  parserOpts,
  recommendedBumpOpts,
  writerOpts,
  gitRawCommitsOpts,
};

// conventional-changelog v8 形态（@semantic-release/commit-analyzer 13 / @semantic-release/release-notes-generator 使用）
const modernPreset = {
  commits: { merges: false },
  parser: parserOpts,
  writer: writerOpts,
  whatBump: recommendedBumpOpts.whatBump,
};

const preset = { ...legacyPreset, ...modernPreset };

/**
 * 同时兼容两代 conventional-changelog preset 加载器：
 * - v7 的消费方直接读 `preset.parserOpts` / `preset.writerOpts`；
 * - v8 的加载器会把 preset 当函数调用，再取 `parser` / `writer` / `whatBump`。
 * 所以这里导出「可调用的函数 + 全部属性」。
 */
export default Object.assign(() => preset, preset);
