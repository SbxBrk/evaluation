
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function F3() {

    if (!new.target) { throw 'must be called with new'; }

}

const v5 = new F3();

function f6(a7, a8) {

    F3[2] = F3;

    let [v9] = "m";

    return v0;

}

v5[Symbol.iterator] = f6;

class C12 {

    constructor(a14) {

        try { new F3(...a14, v5); } catch (e) {}

    }

}

new C12(v5);

Uint32Array.d = Uint32Array;

Uint32Array.d = Uint32Array;

new Uint32Array(6);

Uint8ClampedArray.prototype = Uint8ClampedArray;

new Uint8ClampedArray(165);

function f25(a26, a27, a28) {

    a27 + a27;

    let v32 = new WebAssembly.Global({ value: "i32", mutable: false }, -11);

    const v33 = %WasmStruct();

    let v35 = 915584843;

    v35--;

    const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

        0x01, 0x04, 0x82, 0xE2, 0x01, 0x06, 0x0D, 0x01, 0x7C, 0x00,

        0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xC0, 0x0B,

        0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

        0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));

    v39.exports;

    268435456 + 268435456;

    268435456 + 268435456;

}

f25.arguments = f25;

try { Worker(); } catch (e) {}

const v47 = { type: "function" };

v47.flushDenormals = Symbol;

const v48 = new Worker(f25, v47);

v48.getMessage();

3433 >> 3433;

class C51 {

}

const v52 = { 2798: C51 };

new Int8Array(3433);

Uint8ClampedArray.length;

const v58 = new Uint8ClampedArray(1450);

v58[643] = v58;

const v59 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));