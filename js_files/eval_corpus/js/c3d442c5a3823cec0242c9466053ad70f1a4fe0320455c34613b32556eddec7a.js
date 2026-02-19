
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [536870912,4];
FuzzerInjectionPoint(3);
    v3[8] = 6.832527073193283;
FuzzerInjectionPoint(4);
    const v5 = v3[5] ?? 268435456;
FuzzerInjectionPoint(5);
    v5 >>> v5;
FuzzerInjectionPoint(6);
    return 6.832527073193283;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);