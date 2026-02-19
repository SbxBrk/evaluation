
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    const v6 = new C5();
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v6.constructor(); } catch (e) {}
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
    f0(v7, C5, f0, C5);
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0().toArray();