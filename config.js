// 2027 綿羊籤 — 大廣場資料庫設定（Supabase）
// anon key 本來就是設計成可以公開放在網頁裡的，資料安全靠
// 資料庫的 RLS 與 RPC 函式把關。
// 絕對不要把 service_role / secret key 放進來。

window.SHEEP_PLAZA_CONFIG = {
  SUPABASE_URL: "https://daqzcnaztyhlmgobhbfx.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhcXpjbmF6dHlobG1nb2JoYmZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyODgwMjcsImV4cCI6MjExMzg2NDAyN30.U94xPDjHqO3u8Eqti1zfHQ8Xrh1chY-902eLgGU_ySA",
};
