
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint16Array.constructor;
FuzzerInjectionPoint(2);
[-128,1,-4294967296];
FuzzerInjectionPoint(3);
function f10() {
FuzzerInjectionPoint(4);
    const v11 = new Int16Array();
FuzzerInjectionPoint(5);
    const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(11);
    v12.exports;
FuzzerInjectionPoint(12);
    function f14(a15) {
FuzzerInjectionPoint(13);
        a15 ?? a15;
FuzzerInjectionPoint(14);
        9 ?? a15;
FuzzerInjectionPoint(15);
        v11 && Uint32Array;
FuzzerInjectionPoint(16);
        typeof v12 === "boolean";
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    try { f14(); } catch (e) {}
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
%PrepareFunctionForOptimization(f10);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(23);
f10();