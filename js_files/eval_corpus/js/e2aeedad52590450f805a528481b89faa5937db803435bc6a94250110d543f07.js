
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(16, { maxByteLength: 67 });
FuzzerInjectionPoint(2);
try { v5.transfer(3127); } catch (e) {}
FuzzerInjectionPoint(3);