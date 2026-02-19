
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return a5;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f1(-10, f1, f1, -10);
FuzzerInjectionPoint(5);
try { v6.throw(-10); } catch (e) {}
FuzzerInjectionPoint(6);