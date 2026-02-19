
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x08, 0x01, 0x7E, 0x01, 0x42, 0x80, 0x80, 0x7C, 0x0B,

    0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

    0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(8);
const v3 = v1.exports.wg0;
FuzzerInjectionPoint(9);
function f4(a5) {
FuzzerInjectionPoint(10);
    const v6 = [0];
FuzzerInjectionPoint(11);
    let v7;
FuzzerInjectionPoint(12);
    try { v7 = v6.findLastIndex(v3); } catch (e) {}
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(f4());
FuzzerInjectionPoint(17);
f4();