
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v6 = new Uint8Array();
FuzzerInjectionPoint(4);
        v6[622] %= v4;
FuzzerInjectionPoint(5);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
            return a8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        ("m").endsWith(v4);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
const v14 = f0(f0, v13, v13);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v13, v14, v13);
FuzzerInjectionPoint(16);