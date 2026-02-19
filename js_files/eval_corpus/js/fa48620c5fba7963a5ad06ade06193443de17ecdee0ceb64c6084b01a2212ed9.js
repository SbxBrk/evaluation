
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9.04100282413054,NaN];
FuzzerInjectionPoint(2);
const t0 = (-836097637).constructor;
FuzzerInjectionPoint(3);
const v3 = new t0();
FuzzerInjectionPoint(4);
v3.d = v1;
FuzzerInjectionPoint(5);
v3.d = v3;
FuzzerInjectionPoint(6);