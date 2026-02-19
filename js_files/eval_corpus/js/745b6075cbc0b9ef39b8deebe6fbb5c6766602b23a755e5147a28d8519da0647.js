
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    return Number.isFinite(f0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f2(f2, f0, f0);
FuzzerInjectionPoint(8);
f2(v8, f0, f2);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v8, v8, f0);
FuzzerInjectionPoint(11);