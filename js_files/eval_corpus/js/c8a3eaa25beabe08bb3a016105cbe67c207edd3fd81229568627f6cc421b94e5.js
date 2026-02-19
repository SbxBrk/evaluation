
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
const v3 = v2.byteOffset;
FuzzerInjectionPoint(3);
const v6 = Array(122);
FuzzerInjectionPoint(4);
v6[2] = -3n;
FuzzerInjectionPoint(5);
v6.fill(v3);
FuzzerInjectionPoint(6);
JSON.stringify([3567,3567,v6]);
FuzzerInjectionPoint(7);