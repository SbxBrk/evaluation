
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();

const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

class C3 {

    constructor(a5, a6) {

        const v7 = a6?.constructor;

        try { new v7(); } catch (e) {}

        gc({ execution: "async" });

    }

}

const v13 = new C3();

const v14 = new C3(v2, v13);

const v31 = {

    toString(a16, a17, a18, a19) {

        a16.length = a16;

        function f20(a21, a22, a23, a24) {

            try { a23.toString(v1); } catch (e) {}

            const v26 = { ...this };

            try { v26.readbuffer(v2); } catch (e) {}

            const v28 = v26.testRunner;

            v28.quit(v28);

        }

        f20.arguments = f20;

        f20(a18, a19, this);

        return v2;

    },

};

v31.toString(v14);

class C33 {

}