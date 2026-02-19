
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = `

        try {

            var c = 64;

        } catch(e7) {

        }

    `;

    eval(v5);

    return eval;

}

const v13 = new Worker(f1, { type: "function" });

v13.getMessage();