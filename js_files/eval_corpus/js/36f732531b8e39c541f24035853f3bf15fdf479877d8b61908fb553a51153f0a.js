
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v8 = v7.exports;

        v8.w0(v8, a5, a1);

        class C10 {

            constructor(a12) {

                try {

                    const v16 = {

                        ["h"]: "5",

                        get a() {

                        },

                        7: "5",

                    };

                    super.o();

                } catch(e18) {

                    let v19 = undefined;

                    for (let v21 = 0; v21 < 5; v21++) {

                        const v22 = v21 / -1;

                        const v24 = {

                            valueOf() {

                                v19 = v22;

                            },

                        };

                    }

                }

            }

        }

        for (let v25 = 0; v25 < 5; v25++) {

            new C10(a2);

        }

        return f4;

    }

    %OptimizeFunctionOnNextCall(f4);

    return f4();

}

f0(f0, f0, f0);

f0();