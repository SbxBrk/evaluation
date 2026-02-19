
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [245];
FuzzerInjectionPoint(2);
v1.push(245);
FuzzerInjectionPoint(3);
Object.values(v1);
FuzzerInjectionPoint(4);