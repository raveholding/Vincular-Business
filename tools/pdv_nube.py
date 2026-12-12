"""Activa el respaldo en la nube del punto de venta gratis y el panel de la cartera.
Uso: python3 tools/pdv_nube.py https://<ref>.supabase.co <publishable-key>
 - inyecta tools/free/nube.src.js en web/public/pdv/index.html (y abre connect-src a ese proyecto)
 - genera web/public/cartera/index.html desde tools/free/cartera.src.html"""
import sys,re,pathlib
T=pathlib.Path(__file__).resolve().parent
W=T.parent/'web/public'
url,key=sys.argv[1].rstrip('/'),sys.argv[2]
out=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else W/'pdv/index.html'
s=(W/'pdv/index.html').read_text(encoding='utf8')
js=(T/'free/nube.src.js').read_text(encoding='utf8').replace('__VB_SUPABASE_URL__',url).replace('__VB_SUPABASE_KEY__',key)
s=re.sub(r'\n?<!--vb-nube-->.*?<!--/vb-nube-->\n?','\n',s,flags=re.S)
csp=re.search(r'(Content-Security-Policy" content=")([^"]*)"',s)
pol=re.sub(r"connect-src [^;]*","connect-src "+url,csp.group(2))
s=s[:csp.start(2)]+pol+s[csp.end(2):]
i=s.rindex('</body>')
s=s[:i]+'<!--vb-nube--><script>\n'+js+'\n</script><!--/vb-nube-->\n'+s[i:]
out.write_text(s,encoding='utf8');print('ok',out)
if len(sys.argv)<=3:
    c=(T/'free/cartera.src.html').read_text(encoding='utf8').replace('__VB_SUPABASE_URL__',url).replace('__VB_SUPABASE_KEY__',key)
    (W/'cartera').mkdir(exist_ok=True);(W/'cartera/index.html').write_text(c,encoding='utf8');print('ok cartera')
