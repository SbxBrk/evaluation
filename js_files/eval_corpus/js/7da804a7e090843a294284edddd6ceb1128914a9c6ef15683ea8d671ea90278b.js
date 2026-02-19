
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,1,-4294967296];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(9);
    function f3(a4) {
FuzzerInjectionPoint(10);
        a4.valueOf = v0;
FuzzerInjectionPoint(11);
        return typeof v2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v6;
FuzzerInjectionPoint(14);
    try { v6 = f3(); } catch (e) {}
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();