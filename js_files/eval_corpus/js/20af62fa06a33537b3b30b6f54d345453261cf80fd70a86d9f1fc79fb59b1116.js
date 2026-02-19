
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const v3 = v1.Intl?.NumberFormat;

v3.supportedLocalesOf();

const v21 = {

    toString(a6, a7, a8, a9) {

        try { this.toString(a6, constructor, a8, a8, v1); } catch (e) {}

        function f11(a12, a13, a14, a15) {

            /Jqxn[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mvsy;

            return ({ ...this }).testRunner.quit();

        }

        f11(a7, v3, v1, this);

        return a6;

    },

};

v21.toString();