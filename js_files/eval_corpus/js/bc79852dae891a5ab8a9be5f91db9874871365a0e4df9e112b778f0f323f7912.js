
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    p() {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(12);
            const v4 = v3.exports;
FuzzerInjectionPoint(13);
            v4.f = v4;
FuzzerInjectionPoint(14);
        } catch(e5) {
FuzzerInjectionPoint(15);
            e5.stack;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v7 = new C1();
FuzzerInjectionPoint(20);
v7.p(C1, f0, C1, v7);