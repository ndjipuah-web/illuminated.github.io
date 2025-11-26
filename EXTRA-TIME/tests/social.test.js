/** @jest-environment jsdom */
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Social feed widget', () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html;
        jest.isolateModules(() => {
            require('../script.js');
        });
    });

    test('refresh button exists and is clickable', () => {
        const btn = document.getElementById('refreshFeedBtn');
        expect(btn).not.toBeNull();

        // clicking should add spinning class while refreshing
        btn.click();
        expect(btn.classList.contains('spinning')).toBe(true);
    });
});
