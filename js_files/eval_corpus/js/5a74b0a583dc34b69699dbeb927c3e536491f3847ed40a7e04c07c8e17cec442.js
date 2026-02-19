
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
try { v3.getUint8(); } catch (e) {}
FuzzerInjectionPoint(4);