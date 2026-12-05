# 8부 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from model import EXPR
from playwright.async_api import async_playwright
async def setr(page, sc, name, v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}", [sc, name, v])
async def done(page, sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))", sc)
async def main():
    ok = True
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        page = await b.new_page(); await page.route('**/fonts.g*/**', lambda r: r.abort())
        errs = []; page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#ruler"); await page.wait_for_timeout(800)
        r0 = await done(page, 'ruler'); print('ruler before', r0); ok &= not any(r0)
        for w in ['teacher', 'haru']:
            await setr(page, 'ruler', 'who', w)
            for n, v in [('el', 2.75), ('wr', 3.75), ('cr', 3.6), ('kn', 5.25)]: await setr(page, 'ruler', n, v)
        r = await done(page, 'ruler'); print('ruler after', r); ok &= all(r)
        await page.click('.tabs button[data-t=expr]')
        r0 = await done(page, 'expr'); print('expr before', r0); ok &= not any(r0)
        for k in ['joy', 'surprise', 'fear', 'anger', 'sad']:
            await setr(page, 'expr', 'target', k)
            for n, v in zip(['eye', 'brow', 'corner', 'open'], EXPR[k][1]): await setr(page, 'expr', n, v)
        r = await done(page, 'expr'); print('expr after', r); ok &= all(r)
        await page.click('.tabs button[data-t=layer]')
        r0 = await done(page, 'layer'); print('layer before', r0); ok &= not any(r0)
        for st, items in [('a', ['shirt', 'tie', 'vest', 'jacket']), ('b', ['blouse', 'jumper', 'bolero', 'coat'])]:
            await setr(page, 'layer', 'set', st)
            for i, it in enumerate(items): await setr(page, 'layer', f's{i}', it)
        r = await done(page, 'layer'); print('layer after', r); ok &= all(r)
        await page.click('.tabs button[data-t=bal]')
        r0 = await done(page, 'bal'); print('bal before', r0); ok &= not any(r0)
        for lift, lean in [('30', -6), ('60', -10), ('90', -12)]:
            await setr(page, 'bal', 'lift', lift); await setr(page, 'bal', 'lean', lean)
        r = await done(page, 'bal'); print('bal after', r); ok &= all(r)
        print('errors', errs); ok &= not errs
        await b.close()
    print('MISSIONS', 'OK' if ok else 'FAIL'); sys.exit(0 if ok else 1)
asyncio.run(main())
