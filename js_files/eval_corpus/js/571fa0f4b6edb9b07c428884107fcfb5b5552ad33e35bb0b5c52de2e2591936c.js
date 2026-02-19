
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.013759166301083758,-1e-15];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
const v4 = constructor().Intl;
FuzzerInjectionPoint(4);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(5);
v5(constructor, v5, v5, v4).format(v0);
FuzzerInjectionPoint(6);