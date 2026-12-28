const {chromium}=require('/Users/root1/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const page=await browser.newPage({viewport:{width:1600,height:952},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('file:///Users/root1/Desktop/自我提升/经验分享/演讲.html');
 console.log('Slides:',await page.locator('.slide').count());
 for(let i=0;i<10;i++){
  await page.evaluate(n=>show(n),i);await page.waitForTimeout(300);
  await page.screenshot({path:'/private/tmp/ai-talk-slide-'+(i+1)+'.png'});
  console.log(i+1,await page.locator('.slide.active').evaluate(el=>({width:el.scrollWidth,height:el.scrollHeight})));
 }
 await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');
 console.log('Keyboard page:',await page.locator('#counter').textContent());
 await page.keyboard.press('n');console.log('Notes:',await page.locator('#notes').evaluate(e=>e.open));
 await page.keyboard.press('Escape');await page.keyboard.press('o');
 await page.locator('#overview-list button').nth(4).click();await page.locator('#architecture-image').click();
 console.log('Image:',await page.locator('#zoom-image').evaluate(e=>({loaded:e.complete&&e.naturalWidth>0,width:e.naturalWidth})));
 await page.keyboard.press('Escape');await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>show(0));await page.screenshot({path:'/private/tmp/ai-talk-mobile.png'});
 console.log('Errors:',JSON.stringify(errors));await browser.close();
 if(errors.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
