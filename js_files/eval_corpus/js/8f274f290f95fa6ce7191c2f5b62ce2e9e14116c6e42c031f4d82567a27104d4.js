
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {

    a3.constructor;

}

f0();

function F6(a8, a9) {

    if (!new.target) { throw 'must be called with new'; }

    for (let v10 = 0; v10 < 10; v10++) {

        /.Rr\p{Nd}/dvs;

        const v32 = {

            toString(a13, a14, a15, a16) {

                function f17(a18, a19, a20, a21) {

                    const v28 = {

                        ...this,

                        o(a23, a24, a25, a26) {

                            const v27 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                                0x01, 0x00,

                            ])));

                        },

                    };

                    v28.testRunner.quit();

                }

                f17();

            },

        };

        v32.toString();

        [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];

    }

}

new F6();