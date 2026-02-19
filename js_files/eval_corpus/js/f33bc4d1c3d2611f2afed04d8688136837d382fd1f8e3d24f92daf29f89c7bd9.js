
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1389372866;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-30776,-2147483647,-9007199254740990,1762620933];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v2[f1] = -1389372866;
FuzzerInjectionPoint(8);
        a5 ??= f3;
FuzzerInjectionPoint(9);
        const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7C, 0x7F, 0x7C, 0x7D,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

            0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02,

            0x00, 0x0B,

        ])));
FuzzerInjectionPoint(17);
    } catch(e15) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    ~a5;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f3();
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(24);
f3(v17, v2);