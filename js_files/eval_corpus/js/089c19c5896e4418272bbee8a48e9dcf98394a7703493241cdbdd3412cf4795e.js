
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v4 = [-256,-1];

function f7(a8, a9) {

    const v25 = {

        set d(a14) {

            switch (49229) {

                case v4:

                    Math[-65536n] = this;

                    Uint32Array.prototype = Uint32Array;

                    const v16 = [268435441];

                    try {

                        const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                            0x01, 0x00,

                        ])));

                    } catch(e18) {

                    }

                    const v19 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];

                    class C20 {

                        static #a;

                        [49229] = "n";

                    }

                    new C20(v16, v19);

                    break;

                default:

                    for (let v22 = 0; v22 < 5; v22++) {

                    }

                    try {

                        new f7(3n, 5);

                    } catch(e24) {

                    }

                    break;

                case this:

                case Math:

                    C0.e = 587483712;

                    break;

                case Math:

                    break;

            }

        },

    };

    return Math;

}

new Worker(f7, { type: "function" });