
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        const v4 = {

            set d(a3) {
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        v1 = v4;
FuzzerInjectionPoint(14);
        v4.preventExtensions();
FuzzerInjectionPoint(15);
    } catch(e6) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v1 ?? v1;
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();