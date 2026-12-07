
; /* Start:"a:4:{s:4:"full";s:94:"/local/components/services/form.result.new/templates/services_captcha/script.js?17182610305390";s:6:"source";s:79:"/local/components/services/form.result.new/templates/services_captcha/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
class FormServices {
    constructor(form) {
        this.form = form;
        this.control = form.querySelector('.form__control');
        this.init();
    }

    formSubmitHandler(e) {
        console.log('FormServices');
        e.preventDefault();

        this.setLoading();

        grecaptcha.ready(() => {
            grecaptcha.execute('6Lfa2KofAAAAAONY_77sp0JOLqP8joBSav7gPwF-', {action: 'submit'}).then((token) => {
                const inputRecaptcha = this.form.querySelector('input[name="g_recaptcha_token"]');
                inputRecaptcha.value = token;
                console.log('token', token);


                const formData = new FormData(this.form);
                const data = {};
                formData.forEach((value, key) => {
                    data[key] = value;
                });

                fetch(
                    '/ajax/form.php',
                    {
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        method: 'POST',
                        body: JSON.stringify(data),
                    }
                )
                .then(response => response.json())
                .then((result) => {
                    console.log(result);

                    this.clearErrors();

                    if (result.success) {
                        this.form.reset();
                        this.setSuccess();


                        const webFormIdInput = this.form.querySelector('input[name="WEB_FORM_ID"]');
                        const webFormId = webFormIdInput ? webFormIdInput.value : null;

                        calltouchRequests(
                            result.success['FORM_NAME'], 
                            result.success['EMAIL'], 
                            result.success['PHONE'], 
                            result.success['CALLTOUCH_MODE'], 
                            result.success['CALLTOUCH_SITE'], 
                            webFormId,
                        );

                        reachGoalSubmitForm();
                    }

                    if (result.errors) {
                        Object.keys(result.errors).forEach((key) => {
                            const item = this.form.querySelector(`.body__item[field-sid="${key}"]`);

                            if (item) {
                                const inputWrap = item.querySelector('.item__input');
                                inputWrap.classList.add('item__input_error');

                                const msg = result.errors[key];
                                const msgBlock = item.querySelector('.item__msg');

                                msgBlock.innerHTML = msg;
                            }
                        });

                        this.setReady();
                    }
                })
                .catch((error) => console.log('error', error));
            });
        });
    }

    init() {
        const inputPhone = this.form.querySelector('.body__item[field-sid="PHONE"] input');
        if (inputPhone) Inputmask("+7 (999) 999 99 99").mask(inputPhone); 

        this.form.addEventListener('submit', (e) => this.formSubmitHandler(e));
    }

    clearErrors() {
        const items = this.form.querySelectorAll('.body__item');
        items.forEach((item) => {
            const inputWrap = item.querySelector('.item__input');
            if (inputWrap && inputWrap.classList.contains('item__input_error')) {
                inputWrap.classList.remove('item__input_error');

                const msgBlock = item.querySelector('.item__msg');
                msgBlock.innerHTML = '';
            }
        });
    }

    setLoading() {
        this.control.innerHTML = `
            <button class="button button-green form__submit" type="submit" disabled>
                <svg class="button__loader" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">
                    <circle cx="50" cy="50" r="45" stroke="#777777" stroke-width="10" stroke-linecap="square" fill="none">
                      <animateTransform attributeName="transform" type="rotate" repeatCount="indefinite" dur="2s" values="0 50 50;180 50 50;720 50 50" keyTimes="0;0.5;1"></animateTransform>
                      <animate attributeName="stroke-dasharray" repeatCount="indefinite" dur="2s" values="0 282.7433388230814;282.7433388230814 0;0 282.7433388230814" keyTimes="0;0.5;1"></animate>
                    </circle>
                </svg>
            </button>
        `;
    }

    setSuccess() {
        this.control.innerHTML = `
            <button class="button button-green form__submit" type="submit">Отправлено!</button>
        `;

        setTimeout(() => {
          this.setReady();
        }, '5000');
    }

    setReady() {
        this.control.innerHTML = `
            <button class="button button-green form__submit" type="submit">Отправить</button>
        `;
    }
}


document.addEventListener("DOMContentLoaded", (e) => { 
    document.querySelectorAll('.form_services form').forEach((form) => {
        new FormServices(form);
    });
});

/* End */
;; /* /local/components/services/form.result.new/templates/services_captcha/script.js?17182610305390*/
