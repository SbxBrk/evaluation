
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int32Array(1024);

const v8 = new Float32Array(5);

function F9() {

    if (!new.target) { throw 'must be called with new'; }

}

try { new Date(-4096, -4096, Date, F9, -4096, 1000000.0, -17910n); } catch (e) {}

function f17(a18, a19) {

    const v21 = new ArrayBuffer();

    const v23 = new DataView(v21);

    v23.byteLength;

    return DataView;

}

f17(f17(), f17);

new Uint8ClampedArray(1094);

function F29(a31, a32, a33, a34) {

    if (!new.target) { throw 'must be called with new'; }

    this.h = a34;

    this.g = a33;

    this.a = v5;

}

const v35 = new F29(1094, v8, -2147483648, 5);

new F29(-2147483648, v35, 1094, 9007199254740992);

new F29(1073741823, v5, -2147483648, 1024);

let v43 = 216.27560618618668;

function f47(a48) {

    return 65536;

}

new Float32Array();

v43 ^= v43;

/\x01va\S8C(ab|cde)+/mdvsgi;

/[ya(?=bbb|bb)c]/uiy;

function f57() {

}

function f59(a60, a61, a62) {

    const v63 = { [512]: a61 };

    v63[512] = 512;

    const v64 = v63[-1];

    v64 ?? v64;

}

gc();

const v73 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

    0x01, 0x60, 0x02, 0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x00,

    0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x15, 0x01, 0x13, 0x02, 0x01, 0x7F, 0x01, 0x7F, 0x41,

    0xF2, 0xA1, 0x7D, 0x21, 0x02, 0x20, 0x02, 0x20, 0x01, 0x46,

    0x21, 0x03, 0x0B,

])));

const v74 = v73.exports;

function f76() {

    let v78 = 0;

    do {

        -663532.7850352083 instanceof SharedArrayBuffer;

        v78++;

    } while (v78 < 6)

}

v74.w0();