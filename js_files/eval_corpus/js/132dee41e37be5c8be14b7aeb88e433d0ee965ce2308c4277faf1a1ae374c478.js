
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-4262,-6,4,6,-3596,-65536,-128,575272816,-4096];
FuzzerInjectionPoint(3);
    v1[1] = v1;
FuzzerInjectionPoint(4);
    const v3 = Math.log2(v1);
FuzzerInjectionPoint(5);
    v3 && v3;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);