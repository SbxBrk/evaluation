
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

class C1 {

    constructor(a3, a4) {

        try {

            super.p();

        } catch(e6) {

            e6.stack;

        }

    }

}

const v8 = new C1(v0, v0);

const v26 = {

    toString(a10, a11, a12, a13) {

        let v14;

        try { v14 = this.toLocaleString(); } catch (e) {}

        function f15(a16, a17, a18, a19) {

            const v20 = { ...this };

            ("TeAz").search(a16);

            const v23 = v20.testRunner;

            try { v23.quit(); } catch (e) {}

            return v8;

        }

        f15.arguments = f15;

        f15(a10, v14, this, C1);

        return v0;

    },

};

v26.toString(v8, C1, C1, v26, v8);