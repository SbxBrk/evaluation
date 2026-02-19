
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2801, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
try { Uint32Array.apply(2801, v6); } catch (e) {}
FuzzerInjectionPoint(4);