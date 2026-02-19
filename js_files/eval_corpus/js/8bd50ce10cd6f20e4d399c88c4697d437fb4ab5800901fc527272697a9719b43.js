
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0,1000000.0,-1000.0,6.868796697785598e+307,-1.472783410277989,0.0];
FuzzerInjectionPoint(2);
const v3 = new Float64Array(11);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.constructor = Float32Array;
FuzzerInjectionPoint(5);
v3.slice();
FuzzerInjectionPoint(6);