
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
v2.setUTCSeconds();
FuzzerInjectionPoint(3);
("bigint").trimEnd.name.localeCompare();
FuzzerInjectionPoint(4);
4294967296 >>> 4294967296;
FuzzerInjectionPoint(5);
const v12 = new Int32Array(127);
FuzzerInjectionPoint(6);
new Uint32Array(v12);
FuzzerInjectionPoint(7);