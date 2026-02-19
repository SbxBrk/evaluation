
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [335.66413350279277,546489.1684973149,6.501081216292899,-1e-15,1.5980483083083852e+308,-Infinity];
FuzzerInjectionPoint(2);
const v3 = new Int16Array(128);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3["sort"]();
FuzzerInjectionPoint(5);