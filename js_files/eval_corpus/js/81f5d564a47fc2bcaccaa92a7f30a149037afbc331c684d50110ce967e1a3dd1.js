
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v3 = [649569114,28135,1000,-128,-1];
FuzzerInjectionPoint(5);
class C4 {

    static #b = v0;

    [-2147483647] = C1;

    static {
FuzzerInjectionPoint(9);
        let v6;
FuzzerInjectionPoint(10);
        try { v6 = this(); } catch (e) {}
FuzzerInjectionPoint(11);
        v6 ?? v6;
FuzzerInjectionPoint(12);
        const v8 = v6 ?? v6;
FuzzerInjectionPoint(13);
        v8 ?? v8;
FuzzerInjectionPoint(14);
        let v10;
FuzzerInjectionPoint(15);
        try { v10 = v3(); } catch (e) {}
FuzzerInjectionPoint(16);
        const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x06, 0x01, 0x7F, 0x01, 0x41, 0x08, 0x0B, 0x07, 0x07,

            0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00,

            0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(23);
        class C13 {

        }
FuzzerInjectionPoint(25);
        v10 ?? v10;
FuzzerInjectionPoint(26);
    }

}