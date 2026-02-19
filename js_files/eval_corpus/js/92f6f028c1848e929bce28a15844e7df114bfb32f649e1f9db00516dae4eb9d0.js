
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1.toString(f1, 255n, f1);
FuzzerInjectionPoint(5);
try { v2.normalize(255n); } catch (e) {}
FuzzerInjectionPoint(6);