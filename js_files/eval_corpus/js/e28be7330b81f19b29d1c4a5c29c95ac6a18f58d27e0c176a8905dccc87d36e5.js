
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x09, 0x01, 0x7E, 0x00, 0x42, 0xC3, 0x8A, 0x99, 0x2E,

            0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00,

            0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        return v6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v3.then = f4;
FuzzerInjectionPoint(14);
    return await v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();