
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f3(a4, a5, a6) {

    class C8 {

    }

    function F9(a11, a12, a13, a14) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f15(a16, a17, a18) {

        for (let i = 0; i < 5; i++) {

            const v19 = C8 > a17;

            typeof F9;

            v19 === "symbol";

        }

    }

    f15();

    f15();

    const v25 = %WasmStruct();

    const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x01, 0x60, 0x08, 0x7C, 0x7E, 0x7E, 0x7D, 0x7E, 0x7E, 0x7E,

        0x7F, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01,

        0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07,

        0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));

}

const v32 = { type: "function" };

v32.flushDenormals = F0;

new Worker(f3, v32);