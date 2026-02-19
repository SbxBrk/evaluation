
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date();

class C2 {

}

class C5 {

    [Date] = -3.0;

}

new C5();

const v7 = new C5();

try { new v7(C2, 3); } catch (e) {}

const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

class C10 {

    constructor(a12, a13) {

        gc({ execution: "async" });

    }

}

const v18 = new C10();

const t25 = v18.constructor;

new t25();

const v36 = {

    toString(a22, a23, a24, a25) {

        function f26(a27, a28, a29, a30) {

            a30 ?? a30;

            ({ ...this }).testRunner.quit();

            return a28;

        }

        f26();

        return v9;

    },

};

v36.toString();