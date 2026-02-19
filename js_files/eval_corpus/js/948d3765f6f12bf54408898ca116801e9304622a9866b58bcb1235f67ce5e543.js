
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8.829768823702074e+307];
FuzzerInjectionPoint(2);
const v2 = new ArrayBuffer();
FuzzerInjectionPoint(3);
try { v2.transfer(v0); } catch (e) {}
FuzzerInjectionPoint(4);