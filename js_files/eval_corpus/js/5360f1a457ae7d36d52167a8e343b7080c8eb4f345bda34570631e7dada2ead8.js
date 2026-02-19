
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        return arguments;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(6);
    f3(arguments, f3, a1, f3);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);