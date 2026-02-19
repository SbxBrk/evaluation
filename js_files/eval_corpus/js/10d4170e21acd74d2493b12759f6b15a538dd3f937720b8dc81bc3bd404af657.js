
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,372671.9445096557,-1.0,430529.7580769132,1.862960337429092,7.7679009666569385,-2.3368024568288447e+307,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(2964);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);