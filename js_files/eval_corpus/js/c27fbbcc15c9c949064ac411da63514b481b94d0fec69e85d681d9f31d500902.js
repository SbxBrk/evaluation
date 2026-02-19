
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("pop").__proto__.lastIndexOf(f0, f0, f0, f0, a1);
FuzzerInjectionPoint(3);
    return "pop";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0(f0, f0));
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);