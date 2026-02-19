
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = `

            try {

                function f6(a7, a8) {

                    function f9() {

                        return a7;

                    }

                    class C10 extends f9 {

                    }

                    new C10();

                    return C10;

                }

                f6();

                class C13 {

                    constructor(a15, a16) {

                        %OptimizeFunctionOnNextCall(f6);

                    }

                }

            } catch(e17) {

            }

        `;

        eval(v5);

    }

    return a2;

}

const v23 = new Worker(f0, { type: "function" });

v23.getMessage(Worker);