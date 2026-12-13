// CSS ditanam langsung ke <style> di layout, supaya tampilan selalu muncul walau file statis gagal dimuat.
const css = `
:root{--navy:#0C1220;--navy2:#161F36;--gold:#C6A25A;--gold2:#E9D498;--goldd:#9C7B34;--ivory:#FAF7F0;--ink:#1A1D26;--mute:#6B6F7B;--line:#E6DDC8;--red:#A63A32;--green:#2F7A52;
--gg:linear-gradient(135deg,#A8832F 0%,#EBD79C 48%,#B58E3A 100%);--serif:'Cormorant Garamond',Georgia,'Times New Roman',serif;--sans:'Jost',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
*{box-sizing:border-box}
body{margin:0;font-family:var(--sans);background:var(--ivory);color:var(--ink);line-height:1.6;font-size:16px}
h1,h2,h3{font-family:var(--serif);font-weight:600;margin:0 0 .6rem;line-height:1.15;letter-spacing:.01em}
h2{font-size:2rem}h3{font-size:1.35rem}
h2::after{content:"";display:block;width:52px;height:2px;background:var(--gg);margin-top:10px}
a{color:var(--goldd)}
.wrap{max-width:1140px;margin:0 auto;padding:0 24px}
.stars{color:var(--gold);letter-spacing:.3em;font-size:.8rem}
/* ===== publik ===== */
.top{background:var(--navy);border-bottom:1px solid rgba(198,162,90,.35)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;min-height:76px;gap:16px;flex-wrap:wrap}
.brand{font-family:var(--serif);font-size:1.7rem;font-weight:600;text-decoration:none;display:inline-flex;flex-direction:column;line-height:1.1;background:var(--gg);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:.02em}
.brand .stars{font-family:var(--sans);-webkit-text-fill-color:var(--gold);font-size:.6rem;letter-spacing:.45em;margin-top:3px}
.top nav a{color:#CFC8B4;text-decoration:none;margin-left:28px;font-size:.95rem;letter-spacing:.06em;padding-bottom:3px;border-bottom:1px solid transparent}
.top nav a:hover{color:var(--gold2);border-bottom-color:var(--gold)}
.hero{background:radial-gradient(ellipse at 78% 0%,rgba(198,162,90,.28),transparent 58%),radial-gradient(ellipse at 0% 100%,rgba(198,162,90,.12),transparent 50%),var(--navy);color:#F3EEDF;padding:96px 0 140px;position:relative}
.hero h1{font-size:clamp(2.6rem,6vw,4.6rem);font-weight:500;max-width:760px;color:#FBF6E8;margin:14px 0 20px}
.hero .rule{width:90px;height:2px;background:var(--gg);margin-bottom:22px}
.hero p{max-width:520px;color:#B7B9C4;font-size:1.1rem;margin:0}
.search{background:#fff;border-top:3px solid var(--gold);padding:24px;margin-top:-72px;position:relative;box-shadow:0 24px 60px rgba(12,18,32,.22);display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:18px;align-items:end}
.perks{display:flex;gap:34px;flex-wrap:wrap;margin:34px 0 0;color:var(--mute);font-size:.95rem}
.perks span::before{content:"\\25C6";color:var(--gold);margin-right:10px;font-size:.7rem}
section.blk{padding:56px 0 20px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:28px;margin-top:26px}
.card{background:#fff;border:1px solid var(--line);transition:border-color .2s,box-shadow .2s}
.card:hover{border-color:var(--gold);box-shadow:0 14px 36px rgba(12,18,32,.12)}
.card .pad{padding:20px 22px 22px}
.photo{height:190px;position:relative;display:flex;align-items:flex-end;padding:22px 24px;color:var(--gold2);font-family:var(--serif);font-size:1.55rem;font-weight:600;background:radial-gradient(circle at 25% 15%,rgba(198,162,90,.38),transparent 55%),linear-gradient(160deg,#1C2745,#0C1220)}
.photo::after{content:"";position:absolute;inset:10px;border:1px solid rgba(198,162,90,.55);pointer-events:none}
.p1{background:radial-gradient(circle at 25% 15%,rgba(198,162,90,.38),transparent 55%),linear-gradient(160deg,#2B1620,#10080C)}
.p2{background:radial-gradient(circle at 25% 15%,rgba(198,162,90,.38),transparent 55%),linear-gradient(160deg,#12302B,#08140F)}
.p3{background:radial-gradient(circle at 25% 15%,rgba(198,162,90,.38),transparent 55%),linear-gradient(160deg,#2A2340,#100C1C)}
.p4{background:radial-gradient(circle at 25% 15%,rgba(198,162,90,.38),transparent 55%),linear-gradient(160deg,#33281A,#150F07)}
.price{font-family:var(--serif);font-size:1.7rem;font-weight:700;color:var(--goldd)}
.price small{font-family:var(--sans);font-weight:400}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.chip{background:var(--ivory);border:1px solid var(--line);color:#5B5F6B;padding:2px 10px;font-size:.8rem}
/* ===== form & tombol ===== */
label{display:block;font-size:.85rem;color:var(--mute);margin-bottom:5px;letter-spacing:.03em}
input,select,textarea{width:100%;padding:10px 12px;border:1px solid #D8CFB8;border-radius:0;font:inherit;background:#fff;color:var(--ink)}
input:focus,select:focus,textarea:focus,button:focus-visible,a:focus-visible{outline:2px solid var(--gold);outline-offset:1px;border-color:var(--gold)}
.btn{display:inline-block;background:var(--gg);color:#1B1405;border:0;border-radius:0;padding:11px 22px;font:inherit;font-weight:600;letter-spacing:.05em;cursor:pointer;text-decoration:none;transition:filter .15s}
.btn:hover{filter:brightness(1.08)}
.btn.brass{background:var(--navy);color:var(--gold2)}.btn.red{background:var(--red);color:#fff}
.btn.ghost{background:transparent;color:var(--goldd);border:1px solid var(--gold)}
.btn.ghost:hover{background:rgba(198,162,90,.1)}
.btn.sm{padding:5px 14px;font-size:.85rem}
.err{background:#FBEAE7;color:var(--red);border-left:3px solid var(--red);padding:11px 16px;margin-bottom:16px}
.ok{background:#E9F5EE;color:var(--green);border-left:3px solid var(--green);padding:11px 16px;margin-bottom:16px}
.form{display:grid;gap:16px}.form.two{grid-template-columns:1fr 1fr}
@media(max-width:640px){.form.two{grid-template-columns:1fr}.top nav a{margin:0 18px 0 0}}
.box{background:#fff;border:1px solid var(--line);border-top:2px solid var(--gold);padding:24px;margin-bottom:22px}
.narrow{max-width:460px;margin:60px auto}
.foot{background:var(--navy);color:#9A9CAA;padding:34px 0;font-size:.9rem;border-top:3px solid var(--gold);margin-top:70px}
/* ===== dashboard ===== */
.app{display:grid;grid-template-columns:250px 1fr;min-height:100vh}
.side{background:var(--navy);color:#fff;padding:26px 16px;position:sticky;top:0;height:100vh;display:flex;flex-direction:column;border-right:1px solid rgba(198,162,90,.3)}
.side .brand{display:inline-block;font-size:1.45rem;margin-bottom:6px}
.side small{color:var(--gold);letter-spacing:.06em;display:block}
.side nav{margin:26px 0;flex:1}
.side nav a{display:block;color:#C9C3B1;text-decoration:none;padding:9px 12px;border-left:2px solid transparent;margin-bottom:2px;font-size:.95rem}
.side nav a:hover{color:var(--gold2);background:rgba(198,162,90,.08);border-left-color:var(--gold)}
.side .btn.ghost{width:100%}
.main{padding:34px;overflow-x:auto}
@media(max-width:820px){.app{grid-template-columns:1fr}.side{position:static;height:auto}.side nav{display:flex;flex-wrap:wrap;gap:4px}}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:16px;margin:22px 0}
.stat{background:#fff;border:1px solid var(--line);border-top:2px solid var(--gold);padding:16px 18px}
.stat b{display:block;font-family:var(--serif);font-size:1.9rem;color:var(--goldd);line-height:1.2}.stat span{color:var(--mute);font-size:.85rem}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--line);font-size:.92rem}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid #EFE8D6;vertical-align:top}
th{background:var(--ivory);color:var(--navy);font-weight:600;white-space:nowrap;border-bottom:2px solid var(--gold)}
.tag{display:inline-block;padding:1px 10px;font-size:.78rem;background:#EFE8D6;color:#6B5420}
.tag.lunas,.tag.dikonfirmasi,.tag.checkin{background:#DDF1E5;color:var(--green)}.tag.belum,.tag.dibatalkan{background:#FBE5E2;color:var(--red)}.tag.menunggu{background:#FBF0D2;color:#8A6416}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.bar{height:6px;background:#EFE8D6;overflow:hidden;min-width:90px}.bar i{display:block;height:100%;background:var(--gg)}
details summary{cursor:pointer}
.struk{max-width:380px;margin:20px auto;background:#fff;border:1px dashed var(--mute);padding:24px;font-family:ui-monospace,Consolas,monospace;font-size:.88rem}
.struk hr{border:0;border-top:1px dashed var(--mute)}.struk .r{display:flex;justify-content:space-between;gap:10px}
@media print{.side,.noprint,.top,.foot{display:none!important}.app{display:block}.main{padding:0}body{background:#fff}.struk{border:0}}
`;
export default css;
