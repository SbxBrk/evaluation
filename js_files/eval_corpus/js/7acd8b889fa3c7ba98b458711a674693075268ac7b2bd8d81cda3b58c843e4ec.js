
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v9 = new Float32Array(v8);
FuzzerInjectionPoint(4);
v9[231] = v9;
FuzzerInjectionPoint(5);
v9.constructor = v3;
FuzzerInjectionPoint(6);
v9.slice(v3);
FuzzerInjectionPoint(7);