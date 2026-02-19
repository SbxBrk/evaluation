
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-3.0];
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
const v2 = `toString${v1}string`;
FuzzerInjectionPoint(4);
try { v2.localeCompare(v2, v2); } catch (e) {}
FuzzerInjectionPoint(5);