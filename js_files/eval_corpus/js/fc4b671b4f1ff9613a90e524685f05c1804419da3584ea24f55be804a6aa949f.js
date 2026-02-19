
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00,

        0x00, 0x00, 0x10, 0x40, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

        0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    const v6 = v4.exports.wg0;
FuzzerInjectionPoint(13);
    v6[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(14);
    v6.value = v6;
FuzzerInjectionPoint(15);
    return Symbol;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f2(); } catch (e) {}