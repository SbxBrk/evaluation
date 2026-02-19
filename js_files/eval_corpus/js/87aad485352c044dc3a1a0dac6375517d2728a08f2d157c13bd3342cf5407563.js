
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
        return false >= -a7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f6(4);
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f1(false, false, f1);
FuzzerInjectionPoint(10);
f1(v13, false, v13);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);