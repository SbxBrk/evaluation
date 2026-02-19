
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 64 <= (244 >>> a3);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2();
FuzzerInjectionPoint(5);
f2(64);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2(f2);
FuzzerInjectionPoint(8);