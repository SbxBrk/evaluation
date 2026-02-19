
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.WebAssembly;

const v2 = v1.compile(this, v1, this, this);

const v17 = {

    toString(a4, a5, a6, a7) {

        function f8(a9, a10, a11, a12) {

            const v13 = { ...this };

            v13.testRunner.quit();

            return v13;

        }

        f8(v2, a7, this, this);

        return a5;

    },

};

v17.toString();