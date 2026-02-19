
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [["undefined","undefined","undefined","undefined","undefined"],"undefined"];
FuzzerInjectionPoint(2);
({ __proto__: v2 }).indexOf("undefined");
FuzzerInjectionPoint(3);