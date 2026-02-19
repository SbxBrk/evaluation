
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-289.16749637384726,0.06467369731800188,0.5797132727116827,1.3489765663944996e+307];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(1583, { maxByteLength: 132467558 });
FuzzerInjectionPoint(3);
v2[128] = 1;
FuzzerInjectionPoint(4);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(5);
v8.set(v2);
FuzzerInjectionPoint(6);