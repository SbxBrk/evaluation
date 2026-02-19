
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
const v1 = v0.exports;
FuzzerInjectionPoint(8);
const v5 = {

    c: v1,

    __proto__: v1,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
        return JSON;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
const v6 = { ...v5 };