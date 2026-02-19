
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    Math.floor(Math);
FuzzerInjectionPoint(6);
    Math.min();
FuzzerInjectionPoint(7);
    -12 >> F0;
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);