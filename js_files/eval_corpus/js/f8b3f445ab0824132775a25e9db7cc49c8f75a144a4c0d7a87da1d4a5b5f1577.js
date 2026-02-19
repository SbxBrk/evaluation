
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-256,-1];

function f4(a5, a6) {

    const v28 = {

        set d(a11) {

            switch (49229) {

                case v1:

                    Math[-65536n] = this;

                    Uint32Array.prototype = Uint32Array;

                    const v13 = [268435441];

                    try {

                        const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                            0x01, 0x00,

                        ])));

                    } catch(e15) {

                    }

                    const v16 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];

                    class C17 {

                        static #a;

                        [49229] = "n";

                        static 6 = v13;

                    }

                    new C17(v13, v16);

                    new Uint8Array(ArrayBuffer(7, { maxByteLength: 16 }));

                    break;

                default:

                    for (let v26 = 0; v26 < 5; v26++) {

                        f4(3n);

                    }

                    break;

                case this:

            }

        },

    };

    return a6;

}

new Worker(f4, { type: "function" });