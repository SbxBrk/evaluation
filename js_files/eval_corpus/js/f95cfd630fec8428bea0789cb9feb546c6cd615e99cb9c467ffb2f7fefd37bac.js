
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(10);
            const v4 = v3.exports;
FuzzerInjectionPoint(11);
            v4.f = v4;
FuzzerInjectionPoint(12);
        } catch(e5) {
FuzzerInjectionPoint(13);
            e5.stack;
FuzzerInjectionPoint(14);
            const v7 = e5.stack;
FuzzerInjectionPoint(15);
            try { v7.padEnd("1073741824"); } catch (e) {}
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }

}