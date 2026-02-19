
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = Array(Array);
FuzzerInjectionPoint(2);
const v4 = ({}).constructor.seal(v1);
FuzzerInjectionPoint(3);
v4[0] = v4;
FuzzerInjectionPoint(4);
v1.includes(v1--, -1370502180);
FuzzerInjectionPoint(5);