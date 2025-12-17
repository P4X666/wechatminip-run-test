import automator from 'miniprogram-automator';
import { PROJECT_PATH } from '../config';

describe('index', () => {
    let miniProgram;
    let page;

    beforeAll(async () => {
        miniProgram = await automator.launch({
            projectPath: PROJECT_PATH, // 项目文件地址
            trustProject: true
        });
        page = await miniProgram.reLaunch('/pages/tabs/category');
        await page.waitFor(3000);
    }, 1000 * 60);

    afterAll(async () => {
        await miniProgram.close();
    });

    // it('list number', async () => {
    //     const lists = await page.$$('.first-item');
    //     expect(lists.length).toBe(2);
    //     // const firstItem = await lists[0].text();
    //     // expect(firstItem).toBe('新季系列');
    //     // const secondItem = await lists[1].text();
    //     // expect(secondItem).toBe('折扣季');
    // });
    it('list firstItem', async () => {
        const lists = await page.$$('.first-item');
        const firstItem = lists[0];
        firstItem.tap();
        await page.waitFor(2000);
        const subNames = await page.$$('.sub-name');
        console.log(subNames.length);
        for (let i = 0; i < subNames.length; i++) {
            const subName = await subNames[i].text();
            console.log(subName);
        }
        
        const firstSubName = await subNames[1].text();
        expect(firstSubName).toBe('毛衣针织');
        subNames[1].tap();
        await page.waitFor(6000);
        const currentPage = await miniProgram.currentPage()
        expect(currentPage.path).toContain('pages/product/category')
        // 调用截图
        const pngName = dayjs().format('YYYY-MM-DD_HH-mm-ss') + 'screenshot.png'
        miniProgram.screenshot({
            path: path.join(__dirname,'.', pngName)
        })
    });
});