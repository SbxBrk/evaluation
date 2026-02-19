
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7C, 0x7F, 0x7C, 0x7D,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

            0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02,

            0x00, 0x0B,

        ])));
FuzzerInjectionPoint(11);
    } catch(e12) {
FuzzerInjectionPoint(12);
        ({ c: e12 }).c;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0);
FuzzerInjectionPoint(17);
const v16 = f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
gc();
FuzzerInjectionPoint(20);
f0(v16, v16);