
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = constructor(constructor, f0, f0);
FuzzerInjectionPoint(3);
    v3.escape(v3, a1, f0, v3, f0);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v6);
FuzzerInjectionPoint(10);