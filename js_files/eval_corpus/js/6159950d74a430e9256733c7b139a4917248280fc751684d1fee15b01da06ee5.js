
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.3878473749681052e+308,-1e-15,-426.475349404853,-1000000000.0,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);