
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
v3.setUTCMinutes(3, Uint8ClampedArray);
FuzzerInjectionPoint(3);
v3.setSeconds(3);
FuzzerInjectionPoint(4);
const v9 = new Uint32Array(3127);
FuzzerInjectionPoint(5);
v9.indexOf(9007199254740992);
FuzzerInjectionPoint(6);