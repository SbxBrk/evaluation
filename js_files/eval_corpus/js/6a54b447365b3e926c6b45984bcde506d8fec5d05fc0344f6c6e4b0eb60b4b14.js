
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [484370733n];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2391, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(4);
try { v8.set(v1); } catch (e) {}
FuzzerInjectionPoint(5);