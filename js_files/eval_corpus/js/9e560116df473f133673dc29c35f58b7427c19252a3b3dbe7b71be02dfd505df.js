
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.9773320262316632e+307,-4.0,-1000000000000.0,1000000000000.0,-521287.94508580765,1000000.0,1000.0,9.4373953962102,-100.59344391477066];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
const v3 = ({}).constructor;
FuzzerInjectionPoint(4);
v3.seal(v0);
FuzzerInjectionPoint(5);
v3.values(v0);
FuzzerInjectionPoint(6);