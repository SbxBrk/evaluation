
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array([-9007199254740992,1254625984,12,-65536,1]);
FuzzerInjectionPoint(2);
new Uint16Array(v3);
FuzzerInjectionPoint(3);