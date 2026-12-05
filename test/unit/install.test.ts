import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and LIGHTCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds lightcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\LightCraft\\lightcraft-cli.exe').cli).toBe('C:\\Program Files\\LightCraft\\lightcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\LightCraft\\lightcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\LightCraft\\lightcraft-cli.exe');
  });
  it('takes LIGHTCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\LightCraft\\lightcraft-cli.exe';
    expect(win(cli, { LIGHTCRAFT_DIR: 'D:\\Tools\\LightCraft' }).cli).toBe(cli);
  });
  it('still takes LIGHTCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\LightCraft\\lightcraft-cli.exe';
    expect(win(cli, { LIGHTCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ LIGHTCRAFT_DIR: '/Applications/LightCraft.app' }, (p) => p === '/Applications/LightCraft.app/Contents/MacOS/lightcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/LightCraft.app/Contents/MacOS/lightcraft-cli');
  });
});
