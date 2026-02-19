
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function F1(a3, a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

function f7(a8) {

    new Uint16Array(1073741824);

}

F1[Symbol.toPrimitive] = f7;

class C14 extends C0 {

    static [F1] = C0;

}

const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));

const v18 = v16.exports.w0;

for (const v20 in v16) {

    new Proxy(C14, {});

}

const t29 = this.WebAssembly.promising(v18);

t29();