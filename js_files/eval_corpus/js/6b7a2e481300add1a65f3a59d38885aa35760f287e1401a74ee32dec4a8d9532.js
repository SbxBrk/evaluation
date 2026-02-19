
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(13);
            v7.__proto__ = v7;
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
new C1();