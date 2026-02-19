
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v18 = {

    toString(a1, a2, a3, a4) {

        let v5;

        try { v5 = this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            eval("");

            ({ ...this }).testRunner.quit(eval, f6, a4);

            return eval;

        }

        f6(a1, a3, v5, a3);

        return a3;

    },

};

v18.toString(v18, v18, v18, v18, v18);