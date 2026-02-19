
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

function f9(a10, a11, a12) {

    const v23 = {

        get f() {

        },

        set c(a22) {

        },

    };

}

function f29(a30, a31, a32) {

    let v37 = Uint32Array();

    function f38() {

        return v37;

    }

    [v37,f38,...BigInt64Array] = f38();

}

new Worker(f29, { type: "function" });