
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (7).toString();
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const v4 = {};
FuzzerInjectionPoint(6);
            function f5() {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            function f6(a7) {
FuzzerInjectionPoint(9);
                f6.length = a7;
FuzzerInjectionPoint(10);
                const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            Object.defineProperty(v4, 65536, { enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(18);
            v4[65536] = v4;
FuzzerInjectionPoint(19);
        } catch(e9) {
FuzzerInjectionPoint(20);
            const v11 = e9.stack.replace(7, v1);
FuzzerInjectionPoint(21);
            try { v11.search(v11); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }

}