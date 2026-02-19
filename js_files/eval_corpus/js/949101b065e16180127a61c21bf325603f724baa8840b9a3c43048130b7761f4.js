
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "6n0b";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1.constructor;
FuzzerInjectionPoint(5);
try { v2("6n0b"); } catch (e) {}
FuzzerInjectionPoint(6);