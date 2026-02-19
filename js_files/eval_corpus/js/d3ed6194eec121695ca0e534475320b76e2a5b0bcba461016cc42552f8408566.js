
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11,-687859325,-9223372036854775807,16,17225,-1235206089,1587090401,53528,1000];
FuzzerInjectionPoint(2);
const v1 = [6.606731034276923e+307,-297.00799788112647,-5.945119056707171,63093.014853937784,1000000.0];
FuzzerInjectionPoint(3);
const v4 = Uint8ClampedArray.from(v1 + v1);
FuzzerInjectionPoint(4);
v4.set(v0);
FuzzerInjectionPoint(5);
v4.toSorted();
FuzzerInjectionPoint(6);