
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1332, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
try { new Int16Array(v5, 9007199254740991); } catch (e) {}
FuzzerInjectionPoint(3);