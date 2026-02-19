
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(10);
            const v3 = v2.exports;
FuzzerInjectionPoint(11);
            v3.d = v3;
FuzzerInjectionPoint(12);
        } catch(e4) {
FuzzerInjectionPoint(13);
            e4.stack = e4;
FuzzerInjectionPoint(14);
            e4.stack;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }

}