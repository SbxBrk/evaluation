
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0];
FuzzerInjectionPoint(2);
const v1 = [230388.64438368473,1e-15];
FuzzerInjectionPoint(3);
v1.maximumFractionDigits = v0;
FuzzerInjectionPoint(4);
v1.minimumFractionDigits = v0;
FuzzerInjectionPoint(5);
(256).toLocaleString("number", v1);
FuzzerInjectionPoint(6);