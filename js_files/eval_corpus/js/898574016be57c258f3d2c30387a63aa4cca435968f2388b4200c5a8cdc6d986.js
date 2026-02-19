
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0A,

        0x01, 0x60, 0x05, 0x7D, 0x7D, 0x7C, 0x7C, 0x7F, 0x01, 0x7D,

        0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00,

        0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

    ])));
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = [4,3,-16,-815225792,37438];
FuzzerInjectionPoint(12);
v10.toString = f2;
FuzzerInjectionPoint(13);
try {
FuzzerInjectionPoint(14);
    v10 - Int8Array;
FuzzerInjectionPoint(15);
} catch(e12) {
FuzzerInjectionPoint(16);
    const v13 = BigInt64Array.constructor;
FuzzerInjectionPoint(17);
    try { v13(e12); } catch (e) {}
FuzzerInjectionPoint(18);
} finally {
FuzzerInjectionPoint(19);
}