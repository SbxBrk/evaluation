
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try { g.apply(); } catch (e) {}
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    return f6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const g = f6;
FuzzerInjectionPoint(13);