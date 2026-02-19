
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [59867,6,-9372];
FuzzerInjectionPoint(2);
v2.caseFirst = BigInt64Array;
FuzzerInjectionPoint(3);
try { ("boolean").localeCompare("boolean", "boolean", v2); } catch (e) {}
FuzzerInjectionPoint(4);