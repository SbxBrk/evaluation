
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "number";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1.caller;
FuzzerInjectionPoint(5);
try { v2(f1, 9007199254740990, 9007199254740990, ..."number", "number"); } catch (e) {}
FuzzerInjectionPoint(6);