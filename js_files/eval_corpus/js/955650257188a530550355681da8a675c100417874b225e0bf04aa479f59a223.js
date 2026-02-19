
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v2 = `

        function f3(a4, a5, a6) {

            class C7 extends -48437 {

            }

            return a4;

        }

    `;

    return eval(v2);

}

const v13 = new Worker(f1, { type: "function" });

v13.getMessage(v13, Worker, -48437);