
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { a: "a" };
FuzzerInjectionPoint(3);
    const v3 = v2.a;
FuzzerInjectionPoint(4);
    const v4 = v3 != v3;
FuzzerInjectionPoint(5);
    const v5 = v2.a;
FuzzerInjectionPoint(6);
    v5.f = v5;
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);