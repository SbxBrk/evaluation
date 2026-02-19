
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(8);
function f3(a4, a5) {
FuzzerInjectionPoint(9);
    v1[3765] = a4;
FuzzerInjectionPoint(10);
    return a4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v2.constructor = f3;
FuzzerInjectionPoint(13);
const v6 = v2.constructor;
FuzzerInjectionPoint(14);
try { v6(); } catch (e) {}