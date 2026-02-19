
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1++;
FuzzerInjectionPoint(4);
        const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x00, 0x44, 0xD4, 0x11, 0xFC, 0x1E,

            0xAE, 0x9A, 0x1C, 0x41, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        const v7 = v1 * v4.exports.wg0;
FuzzerInjectionPoint(12);
        v1 === (v7 << v7);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();