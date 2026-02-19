
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 2147483647 / 2147483647;
FuzzerInjectionPoint(2);
const v3 = new Date(2147483647);
FuzzerInjectionPoint(3);
const v4 = v3.setMonth;
FuzzerInjectionPoint(4);
try { v4.call(v1); } catch (e) {}
FuzzerInjectionPoint(5);