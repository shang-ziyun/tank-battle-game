/**
 * 冒烟检查：单文件游戏没有任何构建步骤，所以把「能运行」的底线用脚本钉住。
 *
 *   node tests/smoke.js
 *
 * 检查项：
 *   1. 内联脚本语法正确（抽取出来交给 node --check）
 *   2. 必需 DOM 节点存在，避免改 id 后 JS 静默失效
 *   3. 不引用任何外部资源（无网络也能玩，这是本项目的卖点之一）
 *   4. 文件体积在合理范围（防止误提交大图/压缩包）
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const FILE = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(FILE, 'utf8');

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
  if (!ok) failures.push(name);
};

// 1. 语法检查
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
check('内联脚本数量 >= 1', scripts.length >= 1, `${scripts.length} 段`);
if (scripts.length) {
  const tmp = path.join(os.tmpdir(), `tank-smoke-${Date.now()}.js`);
  fs.writeFileSync(tmp, scripts.join('\n;\n'), 'utf8');
  try {
    execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' });
    check('内联脚本语法通过 node --check', true);
  } catch (e) {
    check('内联脚本语法通过 node --check', false, String(e.stderr || e.message).slice(0, 200));
  } finally {
    fs.unlinkSync(tmp);
  }
}

// 2. 必需节点
const REQUIRED_IDS = ['cv', 'score', 'level', 'lives', 'left', 'startBtn', 'overMsg', 'err'];
for (const id of REQUIRED_IDS) {
  check(`DOM 节点 #${id} 存在`, html.includes(`id="${id}"`));
}

// 3. 无外部资源
const externalRefs = [...html.matchAll(/(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)/g)].map((m) => m[1]);
check('不引用外部脚本/样式/字体', externalRefs.length === 0, externalRefs.join(', '));

// 4. 体积
const kb = Buffer.byteLength(html, 'utf8') / 1024;
check('文件体积在 20–400KB', kb > 20 && kb < 400, `${kb.toFixed(1)}KB`);

if (failures.length) {
  console.error(`\n${failures.length} 项未通过: ${failures.join(' / ')}`);
  process.exit(1);
}
console.log('\n全部通过');
