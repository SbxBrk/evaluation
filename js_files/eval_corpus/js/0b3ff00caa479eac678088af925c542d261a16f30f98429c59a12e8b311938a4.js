
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(8);
    function f2(a3, a4) {
FuzzerInjectionPoint(9);
        function f5() {
FuzzerInjectionPoint(10);
            (typeof 5846n)[1];
FuzzerInjectionPoint(11);
            return f2;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f5();
FuzzerInjectionPoint(14);
        return f5();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v1.valueOf = f2;
FuzzerInjectionPoint(17);
    v1.valueOf();
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();