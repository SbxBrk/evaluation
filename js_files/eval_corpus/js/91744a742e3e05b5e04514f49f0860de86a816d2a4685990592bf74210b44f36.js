
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = new Map(a1);
FuzzerInjectionPoint(3);
    for (const v4 of v3) {
FuzzerInjectionPoint(4);
        a1 ^= v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);