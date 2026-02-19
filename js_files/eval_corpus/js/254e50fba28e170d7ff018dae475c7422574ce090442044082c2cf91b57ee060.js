
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
v2[1073741824] = Uint16Array;
FuzzerInjectionPoint(3);
v2.__proto__;
FuzzerInjectionPoint(4);