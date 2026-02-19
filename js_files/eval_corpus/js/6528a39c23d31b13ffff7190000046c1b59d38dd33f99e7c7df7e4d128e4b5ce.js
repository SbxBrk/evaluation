
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9n];
FuzzerInjectionPoint(2);
const v4 = constructor().Float16Array;
FuzzerInjectionPoint(3);
try { new v4(v1); } catch (e) {}
FuzzerInjectionPoint(4);