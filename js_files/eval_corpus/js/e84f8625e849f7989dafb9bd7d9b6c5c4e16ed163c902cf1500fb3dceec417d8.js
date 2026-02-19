
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v0, {});
FuzzerInjectionPoint(3);
v3.length = 3939691847;
FuzzerInjectionPoint(4);