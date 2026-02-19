
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return [Math,Math.acos(Math)];
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0(f0(f0));
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);