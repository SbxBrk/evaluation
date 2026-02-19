
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f3(a4, a5) {

    const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    C2.onmessage = this;

    const v9 = Uint8ClampedArray(v6, a4, a5, Float32Array, 255, f3);

    const v10 = { __proto__: v9 };

    constructor();

    BigUint64Array.f = BigUint64Array;

    Math.expm1(d);

    const v19 = {

        set d(a18) {

        },

    };

    return Float32Array;

}

new Worker(f3, { type: "function" });