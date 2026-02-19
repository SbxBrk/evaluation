
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    get h() {
FuzzerInjectionPoint(3);
        const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));
FuzzerInjectionPoint(10);
        const v5 = v2.exports.w0.constructor;
FuzzerInjectionPoint(11);
        let v6;
FuzzerInjectionPoint(12);
        try { v6 = new v5(); } catch (e) {}
FuzzerInjectionPoint(13);
        return v6;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v7.h;