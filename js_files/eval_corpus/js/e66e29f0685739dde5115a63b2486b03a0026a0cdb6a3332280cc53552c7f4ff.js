
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,3.694879611309843e+306,-1.0,8.476262638781875e+307,6.7509694411967125,-1000000000.0,-Infinity,1000000.0,-658111.610512502,-132.24824932708225];
FuzzerInjectionPoint(2);
v0[7] = v0;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(4);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(5);
v7.set(v0);
FuzzerInjectionPoint(6);