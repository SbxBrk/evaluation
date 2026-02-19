
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    return 162 in v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(v1, v1, v1);
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);