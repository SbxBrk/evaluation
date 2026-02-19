
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            return a5;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x08, 0x01, 0x7E, 0x01, 0x42, 0x80, 0x80, 0x7C, 0x0B,

            0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

            0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(13);
        const v9 = v7.exports.wg0;
FuzzerInjectionPoint(14);
        Object.defineProperty(v9, "valueOf", { configurable: true, value: f3 });
FuzzerInjectionPoint(15);
        v9.value = v9;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v10 = new C0();
FuzzerInjectionPoint(19);
try { v10.p(C0); } catch (e) {}