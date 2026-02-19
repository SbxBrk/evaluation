
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    const t0 = 2371;
FuzzerInjectionPoint(4);
    t0(2371, f1, -4294967295, 2371);
FuzzerInjectionPoint(5);
    } catch (e) {}
FuzzerInjectionPoint(6);
    const v4 = { a: -4294967295 };
FuzzerInjectionPoint(7);
    v4.a;
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);