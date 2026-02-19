
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(129);
FuzzerInjectionPoint(2);
const v4 = [536870912,4];
FuzzerInjectionPoint(3);
v4[7] = 9223372036854775807;
FuzzerInjectionPoint(4);
v3["set"](v4);
FuzzerInjectionPoint(5);