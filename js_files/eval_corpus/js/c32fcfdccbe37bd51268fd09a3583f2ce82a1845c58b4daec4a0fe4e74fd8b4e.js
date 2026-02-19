
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.WebAssembly;

v1.instantiate(v1);

const v17 = {

    toString(a4, a5, a6, a7) {

        function f8(a9, a10, a11, a12) {

            const v14 = ({ ...this }).testRunner;

            return v14.quit(this, a4, a10, v14, this);

        }

        return f8(a5, this, a7, a6);

    },

};

v17.toString();