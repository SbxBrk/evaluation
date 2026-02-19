
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C4 {

        static {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(12);
                const v7 = v6.exports;
FuzzerInjectionPoint(13);
                v7.f = v7;
FuzzerInjectionPoint(14);
            } catch(e8) {
FuzzerInjectionPoint(15);
                e8.stack;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F0();