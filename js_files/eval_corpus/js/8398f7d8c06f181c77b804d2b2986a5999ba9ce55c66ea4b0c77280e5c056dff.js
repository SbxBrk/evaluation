
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            const v9 = { maxByteLength: 779 };

            [-2.2250738585072014e-308,-2.2250738585072014e-308,-2.2250738585072014e-308,-2.2250738585072014e-308,-2.2250738585072014e-308];

            function f12() {

                return f5;

            }

            class C13 extends f12 {

                constructor(a15) {

                    class C16 {

                        constructor(a18) {

                            class C19 {

                                static {

                                }

                                static [this];

                            }

                        }

                    }

                    async function f21(a22, a23) {

                        await using v24 = a23;

                    }

                }

                static #valueOf(a26) {

                    this.#c;

                }

            }

            return a7;

        }

    `;

    eval(v4);

    return eval;

}

const v33 = new Worker(f0, { type: "function" });

v33.getMessage("function");