
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 >>> a1;
FuzzerInjectionPoint(3);
    const v3 = v2 * v2;
FuzzerInjectionPoint(4);
    return v3 <= v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0(f0);
FuzzerInjectionPoint(7);
f0(v5);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v5);
FuzzerInjectionPoint(10);