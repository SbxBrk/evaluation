
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [257,-1,-4860,-268435456];
FuzzerInjectionPoint(2);
const v4 = new Float32Array(11);
FuzzerInjectionPoint(3);
v4.set(v0);
FuzzerInjectionPoint(4);
v4.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(5);
v4.slice();
FuzzerInjectionPoint(6);