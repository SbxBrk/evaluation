
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v10 = {

        toString(a5, a6, a7) {

            return gc();

        },

    };

    return v10.toString();

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();