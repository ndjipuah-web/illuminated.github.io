/** @jest-environment jsdom */
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Menu and header interactions', () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html;
        // require the script after DOM is ready
        jest.isolateModules(() => {
            require('../script.js');
        });
    });

    test('menu toggle button exists and toggles sidebar', () => {
        const btn = document.getElementById('menuToggle');
        expect(btn).not.toBeNull();

        const sidebar = document.getElementById('sidebar');
        expect(sidebar).not.toBeNull();

        // initial state: no 'active'
        expect(sidebar.classList.contains('active')).toBe(false);

        // click should toggle
        btn.click();
        expect(sidebar.classList.contains('active')).toBe(true);
    });
});
