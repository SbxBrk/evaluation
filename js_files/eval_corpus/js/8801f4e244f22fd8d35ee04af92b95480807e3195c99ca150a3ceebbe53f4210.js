
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(3);
v6.set([5.0,372671.9445096557,-1.0,430529.7580769132,1.862960337429092,7.7679009666569385,-2.3368024568288447e+307,-2.220446049250313e-16]);
FuzzerInjectionPoint(4);