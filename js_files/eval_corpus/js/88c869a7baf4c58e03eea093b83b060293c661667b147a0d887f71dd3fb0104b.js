
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    C0.onmessage = this;

    const v7 = { __proto__: Uint8ClampedArray };

    constructor();

    BigUint64Array.f = BigUint64Array;

    Math.expm1(f1);

    const v24 = {

        __proto__: Array,

        n(a15, a16, a17) {

            return a17;

        },

        p(a19, a20) {

            return this;

        },

        set d(a22) {

            super.d;

        },

    };

    function f25() {

        for (let v26 = 0; v26 < 5; v26++) {

            const v27 = !v26;

            v27 && v27;

        }

        return f25;

    }

    return a3;

}

new Worker(f1, { type: "function" });