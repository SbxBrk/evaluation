
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f1.constructor;
FuzzerInjectionPoint(5);
try { v3("for"); } catch (e) {}
FuzzerInjectionPoint(6);