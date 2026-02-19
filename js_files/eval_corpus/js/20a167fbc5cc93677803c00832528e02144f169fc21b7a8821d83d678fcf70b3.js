
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return { 257: f5 };
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        f5();
FuzzerInjectionPoint(7);
    } catch(e8) {
FuzzerInjectionPoint(8);
        typeof Uint8Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1();
FuzzerInjectionPoint(13);
f1(v10, v10, f1);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);