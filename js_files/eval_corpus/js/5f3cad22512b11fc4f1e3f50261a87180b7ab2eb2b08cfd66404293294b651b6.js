
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(a4, a4, this, a3, a2); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            /[d\011(?:foo)]/dsgiy;

            const v13 = ({ ...this }).testRunner;

            v13.quit();

            return v13;

        }

        f6(a2, f6, this, a4);

        return a1;

    },

};

v16.toString(v16, v16, v16, v16, v16);