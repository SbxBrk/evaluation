
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            function f8() {

                return a3;

            }

            class C9 extends f8 {

                #valueOf(a11, a12, a13, a14) {

                }

                static #valueOf(a16) {

                    this.#c;

                }

            }

            return f5;

        }

    `;

    return eval(v4);

}

const v23 = new Worker(f0, { type: "function" });

v23.getMessage();