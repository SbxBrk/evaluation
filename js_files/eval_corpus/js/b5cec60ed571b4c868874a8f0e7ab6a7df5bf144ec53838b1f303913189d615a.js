
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(11, { maxByteLength: 3556 });
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
try { Float32Array.from(v7); } catch (e) {}
FuzzerInjectionPoint(4);