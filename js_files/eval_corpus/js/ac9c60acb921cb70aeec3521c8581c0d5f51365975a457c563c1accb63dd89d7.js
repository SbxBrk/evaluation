
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = SharedArrayBuffer.apply(SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(4);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(5);
v7[5] = v1;
FuzzerInjectionPoint(6);