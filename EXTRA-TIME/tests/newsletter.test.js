/** @jest-environment jsdom */
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Newsletter form', () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html;
        // mock alert
        global.alert = jest.fn();
        jest.isolateModules(() => {
            require('../script.js');
        });
    });

    test('submitting newsletter with valid email shows thank you alert and resets form', () => {
        const form = document.querySelector('.newsletter-form');
        expect(form).not.toBeNull();

        const input = form.querySelector('input');
        input.value = 'test@example.com';

        // submit
        const event = new Event('submit');
        form.dispatchEvent(event);

        expect(global.alert).toHaveBeenCalled();
        expect(input.value).toBe('');
    });
});
