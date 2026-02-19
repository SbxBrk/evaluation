
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [257,-1,-4860,-268435456];
FuzzerInjectionPoint(2);
v1.push(6);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(11);
FuzzerInjectionPoint(4);
v6.set(v1);
FuzzerInjectionPoint(5);
v6.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(6);
v6.slice();
FuzzerInjectionPoint(7);