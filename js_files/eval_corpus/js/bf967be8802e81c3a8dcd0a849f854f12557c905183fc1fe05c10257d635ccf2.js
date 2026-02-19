
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

const v4 = this.WebAssembly;

const v5 = v4.instantiate(v4, f0);

const v20 = {

    toString(a7, a8, a9, a10) {

        function f11(a12, a13, a14, a15) {

            const v17 = ({ ...this }).testRunner;

            return v17.quit(a15, v17, a15, v17, f0);

        }

        f11();

        return v4;

    },

};

v20.toString(v20, v20, v20, f0, v5);