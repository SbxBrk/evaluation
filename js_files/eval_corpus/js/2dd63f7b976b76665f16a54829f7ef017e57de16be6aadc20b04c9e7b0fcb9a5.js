
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
const v1 = v0.exports;
FuzzerInjectionPoint(8);
class C2 {

    m(a4) {
FuzzerInjectionPoint(10);
        function f5() {
FuzzerInjectionPoint(11);
            return {};
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v7 = {};
FuzzerInjectionPoint(14);
        v7.getPrototypeOf = f5;
FuzzerInjectionPoint(15);
        const v9 = new Proxy(v1, v7);
FuzzerInjectionPoint(16);
        for (const v10 in v9) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v11 = new C2();
FuzzerInjectionPoint(21);
try { v11.m(); } catch (e) {}