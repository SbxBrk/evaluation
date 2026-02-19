
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f21() {
FuzzerInjectionPoint(2);
    for (const v23 in "2") {
FuzzerInjectionPoint(3);
        for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(4);
            function f28() {
FuzzerInjectionPoint(5);
            }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            break;
FuzzerInjectionPoint(9);
        } catch(e32) {
FuzzerInjectionPoint(10);
        } finally {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return BigInt64Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f21();
FuzzerInjectionPoint(22);
f21();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(24);
f21();