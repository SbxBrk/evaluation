
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a3?.toLocaleString.undefined();
FuzzerInjectionPoint(3);
    return 43323;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
try { f1(f1, 43323); } catch (e) {}
FuzzerInjectionPoint(6);