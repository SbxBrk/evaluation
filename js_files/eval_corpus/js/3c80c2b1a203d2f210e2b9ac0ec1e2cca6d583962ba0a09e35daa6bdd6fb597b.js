
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1466710045,-15,-37567];
FuzzerInjectionPoint(2);
v1[2] = v1;
FuzzerInjectionPoint(3);
v1.push(Uint8Array);
FuzzerInjectionPoint(4);
const v4 = new Float32Array(v1);
FuzzerInjectionPoint(5);
v4.toSorted();
FuzzerInjectionPoint(6);