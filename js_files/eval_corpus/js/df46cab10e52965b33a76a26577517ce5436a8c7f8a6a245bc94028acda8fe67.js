
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [100706.92867850536,-911705.3189617585,5.0,-1000000.0];
FuzzerInjectionPoint(2);
v1[2748256223] += Float32Array;
FuzzerInjectionPoint(3);
v1.concat();
FuzzerInjectionPoint(4);