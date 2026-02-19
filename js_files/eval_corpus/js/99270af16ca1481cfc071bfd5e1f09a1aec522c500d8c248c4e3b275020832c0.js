
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(47, { maxByteLength: 47 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(47, 47, 47);
FuzzerInjectionPoint(3);
const v8 = (47 && v6).constructor;
FuzzerInjectionPoint(4);
try { new v8(v4, 47); } catch (e) {}
FuzzerInjectionPoint(5);