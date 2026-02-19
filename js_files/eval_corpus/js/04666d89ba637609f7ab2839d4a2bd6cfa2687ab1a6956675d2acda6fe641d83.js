
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
        return true < -a7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v12 = f6(4);
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(7);
    return v12;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f1(f1, true, true);
FuzzerInjectionPoint(10);
f1(v13, f1, f1(f1, true, v13));
FuzzerInjectionPoint(11);