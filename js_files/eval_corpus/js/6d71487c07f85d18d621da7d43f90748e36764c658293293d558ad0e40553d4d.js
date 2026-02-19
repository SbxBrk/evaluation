
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        const v2 = {};

        function f3(a4, a5, a6) {

            class C8 extends Array {

                static #o(a10, a11) {

                    v2.#o();

                }

            }

            return v1;

        }

        f3(f0, f3, f3);

    `;

    eval(v1);

    return eval;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();