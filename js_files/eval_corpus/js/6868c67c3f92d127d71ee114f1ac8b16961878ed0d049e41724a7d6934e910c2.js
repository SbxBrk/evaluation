
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(2);
v1.constructor = Symbol;
FuzzerInjectionPoint(3);
v1.fill();
FuzzerInjectionPoint(4);