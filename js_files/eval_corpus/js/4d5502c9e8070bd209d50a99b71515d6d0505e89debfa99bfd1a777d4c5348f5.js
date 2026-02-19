
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("function").padEnd("536870887");
FuzzerInjectionPoint(2);
const v4 = new Int16Array("function", "536870887", "function");
FuzzerInjectionPoint(3);
try { v4.map(v2); } catch (e) {}
FuzzerInjectionPoint(4);