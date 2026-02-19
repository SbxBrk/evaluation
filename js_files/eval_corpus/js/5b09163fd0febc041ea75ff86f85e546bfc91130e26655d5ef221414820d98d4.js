
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = constructor();
FuzzerInjectionPoint(3);
    const v3 = v2.TypeError;
FuzzerInjectionPoint(4);
    try { v3(constructor); } catch (e) {}
FuzzerInjectionPoint(5);
    const t4 = v2.load;
FuzzerInjectionPoint(6);
    const v6 = t4();
FuzzerInjectionPoint(7);
    v6 ?? v6;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f0();
FuzzerInjectionPoint(11);
t9();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);