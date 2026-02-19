
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v10 = {

        m(a6, a7, a8) {

            a7 = f1;

            f1 ?? 3;

            return a8;

        },

    };

    return f1;

}

new Worker(f1, { type: "function" });