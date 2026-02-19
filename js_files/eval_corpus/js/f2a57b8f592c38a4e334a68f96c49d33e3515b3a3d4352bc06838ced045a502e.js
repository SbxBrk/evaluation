
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            const v11 = { ...this };

            /(\xed\xb0\x80)\x01/ms;

            v11.testRunner.quit(this);

            return v11;

        }

        return f6();

    },

};

v16.toString();