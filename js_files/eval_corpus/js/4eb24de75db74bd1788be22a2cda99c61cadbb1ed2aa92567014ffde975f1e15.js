
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            -Infinity ** 8;

            return a1;

        }

    `;

    return eval(v4);

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();