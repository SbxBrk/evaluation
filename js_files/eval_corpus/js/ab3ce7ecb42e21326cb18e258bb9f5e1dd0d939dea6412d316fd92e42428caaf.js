
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(7);

class C5 extends Int16Array {

    set c(a7) {

        switch (v4) {

            case this:

                break;

            case 10:

                const v8 = {};

                break;

        }

    }

}

const v9 = new C5();

v9.length = v9;

const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

class C11 {

    constructor(a13, a14) {

        gc({ execution: "async" });

    }

}

const v19 = new C11(C11, BigUint64Array);

const t30 = v19.constructor;

new t30();

const v36 = {

    toString(a23, a24, a25, a26) {

        function f27(a28, a29, a30, a31) {

            const v33 = ({ ...this }).testRunner;

            v33.quit(v33, C5);

            return v10;

        }

        f27.arguments = f27;

        f27(Int16Array, Int16Array, this, v9);

        return v10;

    },

};

v36.toString();