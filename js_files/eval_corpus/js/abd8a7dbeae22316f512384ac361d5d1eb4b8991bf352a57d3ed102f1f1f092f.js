
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.0,1000000000000.0,NaN,-234096.3694897124,1000000.0,-3.0,348111.6695026702,-3.0,0.8569818482867236];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(2964);
FuzzerInjectionPoint(3);
v3.toSorted(v3.set(v0));
FuzzerInjectionPoint(4);