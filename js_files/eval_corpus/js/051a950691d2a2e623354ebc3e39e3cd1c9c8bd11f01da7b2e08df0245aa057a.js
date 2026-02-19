
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = v1.byteOffset;
FuzzerInjectionPoint(3);
const v5 = Array(122);
FuzzerInjectionPoint(4);
v5.fill();
FuzzerInjectionPoint(5);
v5.fill(v2);
FuzzerInjectionPoint(6);
JSON.stringify([3567,3567,v5]);
FuzzerInjectionPoint(7);