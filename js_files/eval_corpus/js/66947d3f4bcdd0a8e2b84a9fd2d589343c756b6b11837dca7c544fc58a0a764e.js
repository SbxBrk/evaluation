
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
v1.g = -1073741824;
FuzzerInjectionPoint(8);
const v6 = {

    m(a3, a4) {
FuzzerInjectionPoint(10);
        v1.g = 2.2262478792180034e+307;
FuzzerInjectionPoint(11);
        return -1073741824;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
v6.m();