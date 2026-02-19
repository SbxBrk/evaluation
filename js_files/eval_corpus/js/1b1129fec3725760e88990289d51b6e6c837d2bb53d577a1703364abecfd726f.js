
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new Uint16Array();
FuzzerInjectionPoint(2);
v2 %= 274.21661330666825;
FuzzerInjectionPoint(3);
let v4 = 122;
FuzzerInjectionPoint(4);
v4++;
FuzzerInjectionPoint(5);
const v6 = Array(v4);
FuzzerInjectionPoint(6);
v6.fill(v2);
FuzzerInjectionPoint(7);
JSON.stringify([3567,3567,v6]);
FuzzerInjectionPoint(8);