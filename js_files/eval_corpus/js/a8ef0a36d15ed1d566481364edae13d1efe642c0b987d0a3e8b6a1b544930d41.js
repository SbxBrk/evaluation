
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.log(2);
FuzzerInjectionPoint(2);
const v5 = new Uint16Array(v2, v2);
FuzzerInjectionPoint(3);
const v6 = v5.buffer;
FuzzerInjectionPoint(4);
try { v6.transfer(-3.0); } catch (e) {}
FuzzerInjectionPoint(5);