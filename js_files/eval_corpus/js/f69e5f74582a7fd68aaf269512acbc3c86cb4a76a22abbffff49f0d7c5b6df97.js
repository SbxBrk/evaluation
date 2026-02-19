
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [6,-6,2147483648,0,6,599800417,4,1073741823];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);