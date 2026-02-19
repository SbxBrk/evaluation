
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2801, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
v4.resize();
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v4);
FuzzerInjectionPoint(4);
try { Uint32Array.apply(2801, v7); } catch (e) {}
FuzzerInjectionPoint(5);