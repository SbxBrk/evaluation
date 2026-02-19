
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        class C2 {

            n(a4, a5) {

                with (Date) {

                }

            }

        }

    `;

    return eval(v1);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();