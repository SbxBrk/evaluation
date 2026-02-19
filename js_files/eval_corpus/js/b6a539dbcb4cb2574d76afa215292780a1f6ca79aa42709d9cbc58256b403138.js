
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = 268435440 >>> 268435440;
FuzzerInjectionPoint(3);
    v7 && a1;
FuzzerInjectionPoint(4);
    const v9 = v7 + -41328699;
FuzzerInjectionPoint(5);
    Math.pow(a1 ?? -41328699, v9);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0(f0, f0, f0()));
FuzzerInjectionPoint(9);
f0(f0, f0, f0);
FuzzerInjectionPoint(10);