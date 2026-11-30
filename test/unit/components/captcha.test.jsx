const React = require('react');

const Captcha = require('../../../src/components/captcha/captcha.jsx');
import {render} from '../../helpers/react-testing-library-wrapper.jsx';

describe('Captcha test', () => {
    beforeEach(() => {
        global.grecaptcha = {
            enterprise: {
                execute: jest.fn(),
                render: jest.fn()
            }
        };
    });

    afterEach(() => {
        delete global.grecaptcha;
        global.document.body.querySelectorAll('script').forEach(script => script.remove());
    });

    test('Captcha load calls props captchaOnLoad', () => {
        const props = {
            onCaptchaLoad: jest.fn()
        };
        render(<Captcha
            {...props}
        />);

        expect(global.grecaptcha.enterprise.render).toHaveBeenCalled();
        expect(props.onCaptchaLoad).toHaveBeenCalled();
    });

    test('Captcha execute calls grecaptcha enterprise execute', () => {
        const props = {
            onCaptchaLoad: jest.fn()
        };
        const captchaInstance = render(<Captcha {...props} />, 'Captcha').instance();
        captchaInstance.executeCaptcha();
        expect(global.grecaptcha.enterprise.execute).toHaveBeenCalled();
    });

    test('Captcha loads the enterprise script when grecaptcha enterprise is not loaded', () => {
        delete global.grecaptcha;
        const props = {
            onCaptchaLoad: jest.fn()
        };
        render(<Captcha {...props} />);

        const script = global.document.body.querySelector('script');
        expect(script.src).toContain('https://www.recaptcha.net/recaptcha/enterprise.js?onload=grecaptchaOnLoad');
        expect(script.src).toContain('render=explicit');
        expect(props.onCaptchaLoad).not.toHaveBeenCalled();
    });

    test('Captcha renders the div google wants', () => {
        const props = {
            onCaptchaLoad: jest.fn()
        };
        const {container} = render(<Captcha
            {...props}
        />);
        expect(container.firstChild).toMatchSnapshot();
    });
});
