
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f2(a3, a4, a5) {

            --0.0;

            return f2;

        }

    `;

    eval(v1);

    return eval;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();