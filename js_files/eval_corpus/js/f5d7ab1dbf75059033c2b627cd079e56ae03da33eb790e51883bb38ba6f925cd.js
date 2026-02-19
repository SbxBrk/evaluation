
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a3.constructor;
FuzzerInjectionPoint(3);
    v5.asIntN();
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { f1(12n, 12n); } catch (e) {}
FuzzerInjectionPoint(7);