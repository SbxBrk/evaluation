
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

    0x00,

])));
FuzzerInjectionPoint(8);
const v3 = v2.exports;
FuzzerInjectionPoint(9);
function f4(a5) {
FuzzerInjectionPoint(10);
    v3.wt0.grow(512);
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
const v9 = f4(f4);
FuzzerInjectionPoint(15);
v9(v9, v9, 512, v9);
FuzzerInjectionPoint(16);
f4(f4);