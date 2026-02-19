
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([220977.31185610103,-Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
const v2 = [v1,v1];
FuzzerInjectionPoint(3);
v1 in v2;
FuzzerInjectionPoint(4);
v2 * v2;
FuzzerInjectionPoint(5);