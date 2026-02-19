
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
const v4 = this.Float16Array;
FuzzerInjectionPoint(3);
try { new v4(v2, 268435441); } catch (e) {}
FuzzerInjectionPoint(4);