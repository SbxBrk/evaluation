
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1611098133;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1 + f1;
FuzzerInjectionPoint(5);
v2.lastIndexOf();
FuzzerInjectionPoint(6);
try { v2.localeCompare(1611098133, v2); } catch (e) {}
FuzzerInjectionPoint(7);