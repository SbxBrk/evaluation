
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(16, { maxByteLength: 128 });
FuzzerInjectionPoint(2);
v4.transferToFixedLength();
FuzzerInjectionPoint(3);
try { v4.resize(); } catch (e) {}
FuzzerInjectionPoint(4);