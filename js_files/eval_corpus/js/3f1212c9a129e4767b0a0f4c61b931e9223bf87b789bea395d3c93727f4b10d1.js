
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.RelativeTimeFormat;

new t0();

const v5 = Array.fromAsync();

v5.constructor.reject();

const v24 = {

    toString(a9, a10, a11, a12) {

        a9.then(this, this);

        function f14(a15, a16, a17, a18) {

            a18 ?? a18;

            return ({ ...this }).testRunner.quit();

        }

        f14();

        return a9;

    },

};

v24.toString(v5);

const v26 = {};