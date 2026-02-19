
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 268435440 >> ~268435440;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = Array(v2);
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        v5 == v5;
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(13);
            return 268435440;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f8();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();