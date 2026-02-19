
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.WebAssembly.instantiate();

const v17 = {

    toString(a4, a5, a6, a7) {

        function f8(a9, a10, a11, a12) {

            ({ ...this }).testRunner.quit(this, this);

            return a6;

        }

        f8(a6, a7, a7, f8);

        return a7;

    },

};

v17.toString();