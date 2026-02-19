
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(7);
FuzzerInjectionPoint(2);
const v3 = v2[5];
FuzzerInjectionPoint(3);
const v5 = new Date();
FuzzerInjectionPoint(4);
const v6 = v5.setTime;
FuzzerInjectionPoint(5);
try { v6.call(v3); } catch (e) {}
FuzzerInjectionPoint(6);