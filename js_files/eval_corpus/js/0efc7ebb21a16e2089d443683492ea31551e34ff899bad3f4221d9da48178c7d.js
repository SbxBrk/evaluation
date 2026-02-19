
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(64);

const v4 = this.WebAssembly;

v4.compile(v2, v4);

const v20 = {

    toString(a7, a8, a9, a10) {

        function f11(a12, a13, a14, a15) {

            ({ ...this }).testRunner.quit();

            return v4;

        }

        return f11(a8, this, a7, a7);

    },

};

v20.toString(v2, this, v20, v2, v2);