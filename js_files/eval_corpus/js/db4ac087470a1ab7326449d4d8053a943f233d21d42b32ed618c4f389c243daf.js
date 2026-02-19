
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C3 {

    [f0] = f0;

    #e;

    constructor(a5) {
FuzzerInjectionPoint(7);
        const v6 = this.constructor;
FuzzerInjectionPoint(8);
        try { new v6(); } catch (e) {}
FuzzerInjectionPoint(9);
    }

    set c(a9) {
FuzzerInjectionPoint(11);
        const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(17);
        super.o();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C3();
FuzzerInjectionPoint(21);
SharedArrayBuffer.constructor;