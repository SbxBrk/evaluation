
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f2(a3, a4, a5) {

            function f6(a7, a8) {

                eval();

                return a5;

            }

            return a3;

        }

        f2(f2, f2, v1);

    `;

    return eval(v1);

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage("function", Worker, Worker, v17, f0);