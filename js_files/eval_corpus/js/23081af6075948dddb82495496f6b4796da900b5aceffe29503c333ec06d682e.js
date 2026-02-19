
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = eval();
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        typeof WeakMap;
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(f3);
FuzzerInjectionPoint(8);
    f3(f3);
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
    f3(v2);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);