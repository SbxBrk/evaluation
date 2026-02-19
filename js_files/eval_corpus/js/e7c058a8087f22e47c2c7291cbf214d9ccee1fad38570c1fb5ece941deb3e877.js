
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-964922.7949599737,2.2250738585072014e-308,-1000000.0];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(256, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);