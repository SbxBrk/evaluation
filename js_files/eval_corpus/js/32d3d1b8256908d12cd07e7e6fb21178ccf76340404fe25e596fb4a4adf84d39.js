
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            class C9 extends F4 {

            }
FuzzerInjectionPoint(9);
            const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(15);
            const t18 = v10.exports;
FuzzerInjectionPoint(16);
            t18[0] = C9;
FuzzerInjectionPoint(17);
        } catch(e12) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C0(C0, C0);