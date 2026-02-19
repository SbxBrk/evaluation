
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.4927423059376508e+308];

function f1(a2, a3) {

    const v8 = {

        p(a5, a6) {

            this(v0);

            return a2;

        },

    };

    eval(a2);

    return v8;

}

new Worker(f1, { type: "function" });