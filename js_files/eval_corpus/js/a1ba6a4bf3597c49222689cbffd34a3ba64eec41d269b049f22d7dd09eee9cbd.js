
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-623021365,1,1024,1698693922,-1,-9];
FuzzerInjectionPoint(2);
v0[5] = v0;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(4);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(5);
v7.set(v0);
FuzzerInjectionPoint(6);