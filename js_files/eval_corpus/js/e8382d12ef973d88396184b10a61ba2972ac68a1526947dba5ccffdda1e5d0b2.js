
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

    const v7 = Uint8ClampedArray(v4, a2, a3);

    const v9 = {

        __proto__: v7,

        valueOf() {

            return a3;

        },

    };

    Array(a2);

    constructor(Array, constructor);

    BigUint64Array.f = BigUint64Array;

    Math.expm1(Array());

    const v23 = {

        set d(a21) {

            switch (49229) {

                case this:

                    super.d;

            }

        },

        ..."45XR9",

    };

    return v23;

}

new Worker(f1, { type: "function" });