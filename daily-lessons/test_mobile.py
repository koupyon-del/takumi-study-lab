"""Run from repo root: python daily-lessons/test_mobile.py (Playwright + Chromium).
Local-only routes, synthetic authentication and writes. No production connection.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

repo=Path(__file__).resolve().parents[1]
mock="""window.writes=[];window.uid=null;window.role='student';
window.supabase={createClient:()=>({
 auth:{onAuthStateChange(){},getSession:async()=>({data:{session:uid?{user:{id:uid}}:null}})},
 from(table){return {
  select(){return this},eq(){return this},maybeSingle:async()=>({data:{role}}),
  upsert:async row=>{writes.push([table,row]);return {error:writes.length===1?'offline':null}}
 }}
})}"""
def respond(route):
    url=route.request.url.split('?')[0]
    if url.startswith('https://cdn.jsdelivr.net/npm/@supabase/'):
        return route.fulfill(body=mock,content_type='application/javascript')
    if not url.startswith('https://localhost/'):return route.abort()
    path=(repo/(url[18:] or 'index.html')).resolve()
    if path.is_relative_to(repo) and path.is_file():return route.fulfill(path=path)
    route.fulfill(status=404,body='')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page=browser.new_page(viewport={'width':360,'height':800},timezone_id='America/New_York')
    page.set_default_timeout(4500)
    page.route('**/*',respond)
    page.clock.set_fixed_time('2026-12-16T14:59:59Z')
    page.goto('https://localhost/')
    card=page.locator('#ts-lesson')
    assert card.count()==1 and card.is_hidden()
    page.clock.set_fixed_time('2026-12-16T15:00:00Z')
    page.evaluate("window.dispatchEvent(new Event('pageshow'))")
    card.locator('summary').first.click()
    assert '∠BAC＝∠DAC' in card.inner_text() and '△ABC' not in card.inner_text()
    card.get_by_text('解説動画を見る').click()
    page.wait_for_function("document.querySelector('#ts-lesson video').readyState>=2 || document.querySelector('#ts-lesson video').error")
    if page.locator('video[aria-label="今日の１問の解説"]').evaluate('v=>!!v.error'):
        assert '動画を読み込めません' in card.inner_text()
        print('Media unavailable: text fallback shown')
    else:
        print('Media loaded')
    card.get_by_text('答えと解説を読む').click()
    assert '△ABC と △ADC' in card.inner_text()
    assert card.locator('fieldset').is_hidden()
    assert page.evaluate("writes.length")==0
    page.evaluate("uid='synthetic';role='parent'")
    for role in ['parent','student']:
        page.evaluate("r=>role=r",role)
        card.locator('summary').first.click()
        card.locator('summary').first.click()
        page.wait_for_timeout(100)
        assert card.locator('fieldset').is_visible()==(role=='student')
    assert card.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    card.get_by_text('ここが分からない').click()
    card.locator('textarea').fill('例'*175)
    send=card.get_by_text('感想を送る',exact=True)
    send.click()
    card.get_by_text('送信を確認できません。',exact=False).wait_for()
    send.click()
    card.get_by_text('感想を送りました。',exact=False).wait_for()
    rows=page.evaluate('writes')
    assert len(rows)==2 and rows[0]==rows[1]
    table,row=rows[0]
    assert table=='daily_lesson_feedback' and row['reaction']=='stuck'
    assert len(row['note'])==160 and row['lesson_date']=='2026-12-17'
    page.clock.set_fixed_time('2026-12-17T15:00:00Z')
    page.evaluate("window.dispatchEvent(new Event('pageshow'))")
    assert card.is_hidden() and page.locator('#ts-daily-order-home').is_visible()
    browser.close()
    print('Daily lesson: mobile checks passed')
