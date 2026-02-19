
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([0.8699753349990971,-906.1670709262488,2.220446049250313e-16,-9.57374064119958,7.020850252871551e+307,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
try { ("b").localeCompare("padEnd", v1); } catch (e) {}
FuzzerInjectionPoint(3);