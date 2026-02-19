
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(16, { maxByteLength: 164 });
FuzzerInjectionPoint(2);
const v7 = this.Float16Array;
FuzzerInjectionPoint(3);
try { new v7(v5, 13); } catch (e) {}
FuzzerInjectionPoint(4);