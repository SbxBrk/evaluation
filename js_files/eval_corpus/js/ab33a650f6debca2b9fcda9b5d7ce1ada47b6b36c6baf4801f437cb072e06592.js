
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.0,0.37698796410260504,-1000000000.0,-1.7976931348623157e+308,712.7951646351485,-2.0,-4.432789521135443];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(3);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);