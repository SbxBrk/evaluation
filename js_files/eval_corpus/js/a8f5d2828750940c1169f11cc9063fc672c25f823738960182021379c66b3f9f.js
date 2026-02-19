
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
try { v6.map(v6); } catch (e) {}
FuzzerInjectionPoint(4);