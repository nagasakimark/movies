import sys,json,asyncio
from playwright.async_api import async_playwright
# usage: shot.py bundle.js "js1=>name1" ...   runs js in a page then screenshots
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1600,'height':900}); pg.on('console',lambda m:print('LOG',m.text[:400]) if 'GPU stall' not in m.text and 'GL Driver' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    await pg.goto('file:///home/claude/movies/test/blank.html'); await pg.evaluate('document.fonts.load("20px Bowlby One").then(()=>Promise.all([...document.fonts].map(f=>f.load())))'); await pg.add_script_tag(path=sys.argv[1])
    for a in sys.argv[2:]:
      js,name=a.split('=>>'); r=await pg.evaluate(js); print(name,r); await pg.screenshot(path=f'shots/{name}.png')
    await b.close()
asyncio.run(main())
