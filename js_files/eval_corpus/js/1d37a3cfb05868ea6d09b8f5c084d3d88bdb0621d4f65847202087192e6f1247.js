
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const t1 = "a";
FuzzerInjectionPoint(3);
    t1[0] = "a";
FuzzerInjectionPoint(4);
    const v2 = { a: "a" };
FuzzerInjectionPoint(5);
    const v3 = v2.a;
FuzzerInjectionPoint(6);
    const v4 = v3 != v3;
FuzzerInjectionPoint(7);
    const v5 = v2.a;
FuzzerInjectionPoint(8);
    v5[0];
FuzzerInjectionPoint(9);
    v5.f = v5;
FuzzerInjectionPoint(10);
    eval();
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);