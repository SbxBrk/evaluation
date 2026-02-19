
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,1,-4294967296];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = new Int16Array(7);
FuzzerInjectionPoint(4);
    let v6 = v5[6];
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    let v9;
FuzzerInjectionPoint(13);
    try { v9 = v0(v6); } catch (e) {}
FuzzerInjectionPoint(14);
    function f10(a11) {
FuzzerInjectionPoint(15);
        const v12 = a11 % a11;
FuzzerInjectionPoint(16);
        a11.valueOf = v9;
FuzzerInjectionPoint(17);
        v6 && Uint32Array;
FuzzerInjectionPoint(18);
        typeof v8 === "boolean";
FuzzerInjectionPoint(19);
        v12 - v12;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    try { f10(); } catch (e) {}
FuzzerInjectionPoint(22);
    return Uint32Array;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(27);
f3();