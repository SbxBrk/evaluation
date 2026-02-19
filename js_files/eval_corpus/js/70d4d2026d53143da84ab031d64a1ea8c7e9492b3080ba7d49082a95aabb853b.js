
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5() {

            return f5;

        }

        class C6 extends f5 {

            constructor(a8) {

                async function f9(a10, a11) {

                    await using v12 = a11;

                    return C6;

                }

                with ({}) {

                }

            }

        }

    `;

    return eval(v4);

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage(f0, "function", v19, "function");