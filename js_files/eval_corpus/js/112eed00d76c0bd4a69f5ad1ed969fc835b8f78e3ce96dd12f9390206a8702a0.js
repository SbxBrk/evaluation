
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            function f8() {

                return f8;

            }

            class C9 extends f8 {

                constructor(a11) {

                    const t8 = 1887;

                    t8.#h = 512;

                    eval = [5.0,-2.2250738585072014e-308];

                }

            }

            return f0;

        }

    `;

    eval(v4);

    return v4;

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();