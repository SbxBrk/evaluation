
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
v1[9] = Int16Array;
FuzzerInjectionPoint(3);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(4);
v4.concat(v1);
FuzzerInjectionPoint(5);