
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7.844464378743239e+307,244.5306129348519,-7.144380050605326];

const v1 = [5.0,0.6154343136584768,1.0];

const v2 = [0.18380202036316495,0.10125475655958716];

const v3 = [v2];

const v4 = [v3,v2,v3];

[v0,v4,v4,v1,v0];

new Uint16Array(232);

new Uint32Array(7);

class C16 extends Uint16Array {

    #d;

    static c = -9905;

}

new C16();

new C16();

new C16();

new Float32Array(257);

const v22 = [];

function F25() {

    if (!new.target) { throw 'must be called with new'; }

}

const v27 = new F25();

function f28(a29, a30) {

    F25[2] = F25;

    let [v31] = "m";

    return v22;

}

v27[Symbol.iterator] = f28;

class C34 {

    constructor(a36) {

        try { new F25(...a36, v27); } catch (e) {}

    }

}

new C34(v27);

Uint32Array.d = Uint32Array;

function f42(a43, a44, a45) {

    const v49 = {

        [a43](a47, a48) {

        },

        f: a44,

    };

}

f42();

f42();

Uint32Array.d = Uint32Array;

new Uint32Array(6);

function f53(a54, a55, a56) {

    const v57 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    function f58(a59) {

    }

}

const v63 = new Worker(f53, { type: "function" });

v63.getMessage();

const v65 = {};

class C66 {

}

const v67 = {};

const v68 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));