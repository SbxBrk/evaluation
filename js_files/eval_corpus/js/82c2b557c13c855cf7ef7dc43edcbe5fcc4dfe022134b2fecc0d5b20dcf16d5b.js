
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-289.16749637384726,0.06467369731800188,0.5797132727116827,1.3489765663944996e+307];
FuzzerInjectionPoint(2);
v1[3] = v1;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(1583, { maxByteLength: 132467558 });
FuzzerInjectionPoint(4);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(5);
v7.set(v1);
FuzzerInjectionPoint(6);