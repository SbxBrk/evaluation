
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return ("undefined").constructor.fromCharCode(a2);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(f1, f1);
FuzzerInjectionPoint(5);
f1(f1, f1);
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(f1, f1);
FuzzerInjectionPoint(8);