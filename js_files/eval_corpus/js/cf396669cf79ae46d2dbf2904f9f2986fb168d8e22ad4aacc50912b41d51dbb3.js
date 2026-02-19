
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    class C5 {

    }

    const v7 = { 3735770665: -663532.7850352083 };

    class C8 {

    }

    function f9() {

        return Uint32Array;

    }

    const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x01, 0x7D, 0x00, 0x02,

        0x17, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

        0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

        0x76, 0x39, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00, 0x0A, 0x0A,

        0x01, 0x08, 0x01, 0x01, 0x6F, 0x10, 0x00, 0x21, 0x01, 0x0B,

    ])),

    { imports: {

        import_0_v9: f9,

    } });

    function F14() {

        if (!new.target) { throw 'must be called with new'; }

    }

    let v17;

    try {

    const t0 = -0.0;

    v17 = t0(F14);

    } catch (e) {}

    v17 ?? v17;

    const v19 = {};

    const v22 = new Uint32Array(3127);

    const v24 = new BigInt64Array();

    function f25() {

        return v22;

    }

    function f26(a27, a28, a29, a30) {

        return f26;

    }

    let v31 = f26(256, 256, v24);

    [v31,f25,...BigInt64Array] = f25();

    return f1;

}

const v35 = { type: "function" };

const v36 = new Worker(f1, v35);

v36.getMessage(v35);