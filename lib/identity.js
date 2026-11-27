/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（NCCN #16 肝胆癌 · 小肝胆宝 HepbiliPal）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（hepatobiliary-main）。
 * `API_PREFIX` 必须为包名 slug（hepatobiliary-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'hepatobiliary-main'
export const PACKAGE_NAME = '@xyb-community/hepatobiliary-workbench'
export const API_PREFIX = 'hepatobiliary'
export const HOME_DIR = 'hepatobiliary'
export const DB_FILE = 'hepatobiliary_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7866
