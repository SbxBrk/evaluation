
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `toString${-3.0}string${-57060}WcMmS`;
FuzzerInjectionPoint(2);
try { v2.localeCompare(v2, v2); } catch (e) {}
FuzzerInjectionPoint(3);