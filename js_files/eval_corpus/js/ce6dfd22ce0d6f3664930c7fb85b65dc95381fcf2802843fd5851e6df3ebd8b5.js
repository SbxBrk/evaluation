
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.WebAssembly;

const v3 = v2.instantiate(v2, 2.0);

const v18 = {

    toString(a5, a6, a7, a8) {

        function f9(a10, a11, a12, a13) {

            ({ ...this }).testRunner.quit(v2);

            return v3;

        }

        return f9();

    },

};

v18.toString();