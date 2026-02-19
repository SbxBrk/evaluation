
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,37460,-11,2125561429];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return 65537 - (v0 - v0);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f1(v0, v0);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v7, f1);
FuzzerInjectionPoint(9);