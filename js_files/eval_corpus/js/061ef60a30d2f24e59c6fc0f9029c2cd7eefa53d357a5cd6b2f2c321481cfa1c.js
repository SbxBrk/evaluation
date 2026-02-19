
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.debugger;
FuzzerInjectionPoint(2);
v1.enable();
FuzzerInjectionPoint(3);
const v3 = v1.disable;
FuzzerInjectionPoint(4);
const v4 = v3.length;
FuzzerInjectionPoint(5);
const v5 = v4 >> v4;
FuzzerInjectionPoint(6);
v3(v5, v5);
FuzzerInjectionPoint(7);