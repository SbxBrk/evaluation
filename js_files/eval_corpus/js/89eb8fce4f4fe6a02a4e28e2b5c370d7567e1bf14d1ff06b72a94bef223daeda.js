
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        function f5(a6, a7, a8, a9) {

            const v10 = %WasmArray();

            try { a8.toString(); } catch (e) {}

            return ({ ...this }).testRunner.quit();

        }

        return f5(a3, a4, this);

    },

};

v16.toString(v16, v16, v16);