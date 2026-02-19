
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-19482,"2"];
FuzzerInjectionPoint(2);
try { v2.findLast(v2); } catch (e) {}
FuzzerInjectionPoint(3);
for (const v4 in v2) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);