
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1000.0,1000000.0,304.29425362219627])[1];
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(3);
const v9 = new Float32Array(v8);
FuzzerInjectionPoint(4);
v9[57] = v1;
FuzzerInjectionPoint(5);
const v10 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(6);
v10.set(v9);
FuzzerInjectionPoint(7);