
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f18() {
FuzzerInjectionPoint(2);
    const v21 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(8);
    class C25 {

    }
FuzzerInjectionPoint(10);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v27 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(13);
    class C28 {

        [v27];

    }
FuzzerInjectionPoint(16);
    return 257;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f18();
FuzzerInjectionPoint(19);
f18();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(21);
f18();