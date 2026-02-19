
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {

        if (a5) {

        } else {

        }

    }

    p(a7) {

        const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

    }

}

const v9 = new C2(-3, -524273992);

function f10(a11, a12) {

    const v19 = {

        [v9](a14, a15, a16, a17) {

            const v18 = {};

        },

    };

}

function f20(a21, a22, a23) {

    const v29 = {

        o(a25, a26, a27, a28) {

        },

    };

}

function f30(a31, a32, a33) {

    const v34 = %WasmStruct();

}

const v38 = new Worker(f30, { type: "function" }, "function");

v38.getMessage();