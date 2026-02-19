
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,-971523.0228818288,2.2250738585072014e-308,14071.873231372447,-1000000.0];
FuzzerInjectionPoint(2);
const v3 = { maxByteLength: 3721665499 };
FuzzerInjectionPoint(3);
const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(9);
v0.__proto__ = v4;
FuzzerInjectionPoint(10);
const v6 = new SharedArrayBuffer(491, v3);
FuzzerInjectionPoint(11);
const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(12);
v8.set(v0);