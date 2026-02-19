
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-4096,9,-1904627462,24564,593952333,-9223372036854775808,-372294104,-1,4294967296,960407763])[5];
FuzzerInjectionPoint(2);
const v4 = Array(103);
FuzzerInjectionPoint(3);
v4[103] = -0.0;
FuzzerInjectionPoint(4);
v4.includes(v1);
FuzzerInjectionPoint(5);