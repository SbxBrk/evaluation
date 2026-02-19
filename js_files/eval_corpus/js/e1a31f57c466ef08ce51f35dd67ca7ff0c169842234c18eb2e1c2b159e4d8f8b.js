
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,1000000000000.0,-1.0,219867.74784303852,498270.59290496167,808590.9437076692];
FuzzerInjectionPoint(2);
v0[3] = v0;
FuzzerInjectionPoint(3);
let v1 = v0.unshift();
FuzzerInjectionPoint(4);
v1++;
FuzzerInjectionPoint(5);
v1++;
FuzzerInjectionPoint(6);
const v6 = new Int32Array(v0.flat(v1));
FuzzerInjectionPoint(7);
v6.sort();
FuzzerInjectionPoint(8);