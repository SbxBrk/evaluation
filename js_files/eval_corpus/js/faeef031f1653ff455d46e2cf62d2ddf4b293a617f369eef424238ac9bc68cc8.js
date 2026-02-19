
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
v1.buffer.transferToFixedLength();
FuzzerInjectionPoint(3);
const v5 = this.Atomics;
FuzzerInjectionPoint(4);
try { v5.notify(v1); } catch (e) {}
FuzzerInjectionPoint(5);