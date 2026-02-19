
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -163530867 * -163530867;
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
v3[106] = v1;
FuzzerInjectionPoint(4);
({ __proto__: v3 }).toLocaleString();
FuzzerInjectionPoint(5);