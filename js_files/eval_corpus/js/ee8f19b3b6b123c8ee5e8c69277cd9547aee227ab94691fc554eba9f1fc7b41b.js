
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    f0 = a1;

    const v6 = {

        p(a3, a4) {

            super.h = 0;

            return this;

        },

    };

    return v6;

}

new Worker(f0, { type: "function" });