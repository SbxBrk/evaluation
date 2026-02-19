
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-16,512,2147483648,10000];

const v1 = [1073741824,1764546443];

const v2 = [-1674500917,127,-57205,255,-1178464215,-459199307,-147291181,-9223372036854775807,2079741096,-57021];

class C6 {

    static 0 = v1;

    2147483648 = v0;

    static #f = v2;

    [4096] = v1;

    static [-2];

    static toString(a8, a9) {

        [] = v2;

        super.b |= -9007199254740991;

        return -9007199254740991;

    }

}

C6.length = C6;

const v10 = new C6();

new C6();

const v12 = new C6();

13n / 13n;

function f17() {

    return f17;

}

f17.arguments = f17;

function F18(a20, a21) {

    if (!new.target) { throw 'must be called with new'; }

    try { this.constructor(v10, v2); } catch (e) {}

    try { a20(-9007199254740991, -9007199254740991); } catch (e) {}

    const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x01, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F, 0x00, 0x03,

        0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06,

        0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x13, 0x01, 0x11, 0x02, 0x01, 0x7F,

        0x01, 0x7F, 0x41, 0x07, 0x21, 0x05, 0x20, 0x05, 0x20, 0x04,

        0x4F, 0x21, 0x06, 0x0B,

    ])));

    const v34 = v32.exports.w0();

    v34 ?? v34;

}

const v36 = new F18(F18, f17);

function f39(a40, a41) {

    try { a41(); } catch (e) {}

    for (let v43 = 0; v43 < 32; v43++) {

        a41["p" + v43] = v43;

    }

    return a40;

}

Int32Array[Symbol.iterator] = f39;

const v48 = new Int32Array(F18, 1073741824, 1073741824);

const v49 = v48?.constructor;

function f50(a51, a52) {

    const v55 = new Date();

    [v55,v55,v55];

    return Date;

}

v49[Symbol.iterator] = f50;

try { new v49(Int32Array, Int32Array, v36); } catch (e) {}

try { new Uint16Array(Uint16Array, C6, v12); } catch (e) {}