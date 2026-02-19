
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            for (let v8 = 0; v8 < 5; v8++) {

            }

            function f9() {

                return f5;

            }

            class C10 extends f9 {

                constructor(a12) {

                    class C13 {

                        constructor(a15) {

                            class C16 {

                                static {

                                }

                                static [this];

                            }

                        }

                    }

                    function f18(a19, a20) {

                        const v22 = new Int8Array(a19);

                        v22[487] = v22;

                        return v22;

                    }

                    f18(f18);

                    -"object";

                    [0.13998292346941732,0.13514431443309294,674045.1860961753,-1000000.0];

                    ({}).constructor;

                }

                static #valueOf(a30) {

                    this.#c;

                }

            }

            /\u{12345}\u{23456}/dvi;

            return f5;

        }

    `;

    eval(v4);

    return f0;

}

const v38 = new Worker(f0, { type: "function" });

v38.getMessage();