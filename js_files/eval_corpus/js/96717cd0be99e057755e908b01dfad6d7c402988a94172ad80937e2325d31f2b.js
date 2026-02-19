
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        class C2 {

            n(a4, a5) {

                this.#d = a5;

            }

        }

    `;

    return eval(v1);

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(f0, v11, Worker);