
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
        const v2 = {};
FuzzerInjectionPoint(10);
        const v3 = %WasmStruct();
FuzzerInjectionPoint(11);
        v1 = v2;
FuzzerInjectionPoint(12);
        v2.preventExtensions();
FuzzerInjectionPoint(13);
    } catch(e5) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v1 ?? v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();