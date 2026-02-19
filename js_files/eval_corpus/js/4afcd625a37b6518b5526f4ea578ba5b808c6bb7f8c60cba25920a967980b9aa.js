
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.38073911206941513];

function f1(a2, a3, a4) {

    const v5 = `

        function f6(a7, a8) {

            function f9() {

                return a8;

            }

            class C10 extends f9 {

                constructor(a12) {

                    class C13 {

                        constructor(a15) {

                            let v14 = this;

                            [...v14 = v0];

                        }

                    }

                }

                static #valueOf(a18) {

                    this.#c;

                }

            }

            return C10;

        }

    `;

    return eval(v5);

}

const v25 = new Worker(f1, { type: "function" });

v25.getMessage();