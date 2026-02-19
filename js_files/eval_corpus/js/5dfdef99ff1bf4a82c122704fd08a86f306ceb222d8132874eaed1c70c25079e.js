
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 10; i4;) {
FuzzerInjectionPoint(2);
    i4 /= -34827;
FuzzerInjectionPoint(3);
    const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(9);
    function f10(a11) {
FuzzerInjectionPoint(10);
        try { a11(v9, a11, arguments, ...arguments); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(f10);
FuzzerInjectionPoint(13);
}