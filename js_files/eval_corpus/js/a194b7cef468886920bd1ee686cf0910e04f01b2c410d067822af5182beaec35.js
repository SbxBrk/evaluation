
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array[0] = "zS";
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
v3[78] = 1073741824;
FuzzerInjectionPoint(4);
({ __proto__: v3 }).toLocaleString(Array);
FuzzerInjectionPoint(5);