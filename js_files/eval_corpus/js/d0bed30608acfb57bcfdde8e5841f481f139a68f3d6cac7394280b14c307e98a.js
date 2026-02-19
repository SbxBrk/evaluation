
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 9; i4; i4 + i4) {
FuzzerInjectionPoint(2);
    i4 /= -34827;
FuzzerInjectionPoint(3);
    const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(9);
    function f11(a12) {
FuzzerInjectionPoint(10);
        a12(v10);
FuzzerInjectionPoint(11);
        return a12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v14 = [1073741825,16,44145,-12393,70698467,6,64,-4096];
FuzzerInjectionPoint(14);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(15);
        v14 **= v15;
FuzzerInjectionPoint(16);
        function f16() {
FuzzerInjectionPoint(17);
            return v15;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}