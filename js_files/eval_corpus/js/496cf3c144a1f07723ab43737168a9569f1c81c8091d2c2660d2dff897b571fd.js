
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

function f4(a5, a6) {

    while (30271) {

        const v9 = Symbol.dispose;

        const v11 = {

            [v9]() {

            },

        };

        using v12 = v11;

    }

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });