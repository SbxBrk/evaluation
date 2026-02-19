
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v3 = [59867,6,-9372];
FuzzerInjectionPoint(3);
v3.collation = v1;
FuzzerInjectionPoint(4);
try { ("boolean").localeCompare("boolean", "boolean", v3); } catch (e) {}
FuzzerInjectionPoint(5);