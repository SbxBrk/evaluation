
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new Uint16Array();
FuzzerInjectionPoint(2);
v2 %= 274.21661330666825;
FuzzerInjectionPoint(3);
const v5 = Array(122);
FuzzerInjectionPoint(4);
v5.fill(v2);
FuzzerInjectionPoint(5);
JSON.stringify([3567,3567,v5]);
FuzzerInjectionPoint(6);