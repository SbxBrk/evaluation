
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    const t5 = C1.__proto__;
FuzzerInjectionPoint(7);
    t5.prepareStackTrace = C0;
FuzzerInjectionPoint(8);
    class C3 {

        static {
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(17);
                const v6 = v5.exports;
FuzzerInjectionPoint(18);
                v6.f = v6;
FuzzerInjectionPoint(19);
            } catch(e7) {
FuzzerInjectionPoint(20);
                e7.stack;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
} catch(e9) {
FuzzerInjectionPoint(25);
}