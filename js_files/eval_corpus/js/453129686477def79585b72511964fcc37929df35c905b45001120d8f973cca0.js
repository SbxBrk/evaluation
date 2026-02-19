
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(170);

const v5 = new BigInt64Array(15);

try { v5.sort(v5); } catch (e) {}

const v9 = new Int16Array(1024);

try { v9.reverse(); } catch (e) {}

16 + 16;

Float32Array.prototype = Float32Array;

const v15 = new Float32Array(16);

function f16(a17) {

    for (let v18 = 0; v18 < 5; v18++) {

    }

    return a17;

}

v15[Symbol.toPrimitive] = f16;

v15[11] = v15;

let v21 = 93;

v21++;

const v24 = new Uint32Array(v21);

v24[17] = v24;

0 >>> 0;

new Float32Array(0);

~-37322;

1073741824 - 1073741824;

const v33 = [-5.557408619946262,9.29728768853738e+307];

let v34;

try { v34 = v33.indexOf(170); } catch (e) {}

const v45 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x01, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F, 0x00, 0x03,

    0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01, 0x01,

    0x06, 0x8E, 0xC6, 0x02, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x1E,

    0x01, 0x1C, 0x03, 0x01, 0x7F, 0x01, 0x7B, 0x01, 0x7B, 0x41,

    0x09, 0x21, 0x05, 0x20, 0x02, 0xFD, 0x06, 0x00, 0x0A, 0x21,

    0x06, 0x20, 0x04, 0xFD, 0x01, 0x00, 0x08, 0x21, 0x07, 0x0B,

])));

const v46 = v45.exports;

const v47 = v46?.w0;

try { new v47(v46, v34, v46, v34, v15); } catch (e) {}

let v49;

try { v49 = v46.w0(-37322, 1073741824, v33, -37322, -37322); } catch (e) {}

v49 ?? v49;

const v51 = v49 ?? v49;

v51 ?? v51;