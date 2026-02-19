
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /t\P{scx=Greek}/mviy;

const v24 = {

    toString(a2, a3, a4, a5) {

        function f6(a7, a8, a9, a10) {

            const t1 = constructor().Intl.PluralRules;

            const v17 = new t1();

            v17.selectRange(255, 256);

            const v19 = /Jqxn[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mvsy;

            const v21 = ({ ...this }).testRunner;

            return v21.quit(v21, f6, v19, a4);

        }

        f6();

        return a2;

    },

};

v24.toString(v24, v0);