
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();
FuzzerInjectionPoint(2);
try { ("b").localeCompare("padEnd", v1); } catch (e) {}
FuzzerInjectionPoint(3);