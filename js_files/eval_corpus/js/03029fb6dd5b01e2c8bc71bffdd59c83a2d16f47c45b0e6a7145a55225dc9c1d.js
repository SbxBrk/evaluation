
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    class C6 {

        constructor(a8) {

            const v9 = [257];

            function F10(a12, a13) {

                if (!new.target) { throw 'must be called with new'; }

            }

            class C14 extends F10 {

                static #n(a16, a17, a18) {

                }

                h = v9;

                static m(a20, a21, a22) {

                    F10(C6);

                }

            }

            const v25 = Math.cos(a3);

            class C26 {

            }

            const v27 = new C26();

            const v28 = { [Uint8Array]: v25, ...v27 };

            for (let i = 0; i < 5; i++) {

            }

            const v31 = new Uint32Array(3127);

            const v33 = new BigInt64Array();

            function f34() {

                return v31;

            }

            function f35(a36, a37, a38, a39) {

                const v43 = {

                    get g() {

                        !this;

                        a36.sqrt();

                    },

                };

            }

            let v44 = f35(256, 256, v33);

            const v45 = /MjL/mdvi;

            const v46 = /[x]*/mudsg;

            class C47 {

                static set d(a49) {

                }

            }

            v45[4] = v46;

            v46.exec();

            class C51 extends C47 {

            }

            const v52 = new f35();

            let v54 = v52 >> v52;

            128 ** v54;

            const v56 = f34();

            f34();

            [v44,f34,...BigInt64Array] = v56;

            for (let v58 = 0; v58 < 5; v58++) {

            }

            class C60 {

            }

            let v61 = 36;

            v61++;

            class C63 {

                p(a65, a66) {

                    v54 = v61;

                    C26();

                    return v46;

                }

            }

        }

    }

    new C6();

}

const v72 = new Worker(f2, { type: "function" });

v72.getMessage();