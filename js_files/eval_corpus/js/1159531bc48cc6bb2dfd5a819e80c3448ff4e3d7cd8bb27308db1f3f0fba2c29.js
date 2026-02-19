
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(3);
    -402656488 >= 128n;
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0());
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);