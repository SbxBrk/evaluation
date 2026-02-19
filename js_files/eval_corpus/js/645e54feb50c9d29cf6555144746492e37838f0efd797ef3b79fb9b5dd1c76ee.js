
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0();
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v11, v10, f0);
FuzzerInjectionPoint(12);