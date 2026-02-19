
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(8);
    const v4 = v3.exports;
FuzzerInjectionPoint(9);
    function f5(a6) {
FuzzerInjectionPoint(10);
        return v4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    class C7 extends f5 {

        [undefined];

    }
FuzzerInjectionPoint(15);
    const v8 = new C7();
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f1(); } catch (e) {}