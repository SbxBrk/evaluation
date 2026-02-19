
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.08744074730537432,1.7976931348623157e+308,-4.0,-4.9042441963048855,0.0];
FuzzerInjectionPoint(2);
const v4 = { maxByteLength: 512 };
FuzzerInjectionPoint(3);
v1[9] = 0;
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(127, v4);
FuzzerInjectionPoint(5);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(6);
v8.set(v1);
FuzzerInjectionPoint(7);