
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array();
FuzzerInjectionPoint(2);
const v4 = 2413 >>> Float32Array;
FuzzerInjectionPoint(3);
v4 >> v4;
FuzzerInjectionPoint(4);
const v7 = new BigUint64Array();
FuzzerInjectionPoint(5);
v7.join();
FuzzerInjectionPoint(6);
let v11 = /a\sc?/mgiy;
FuzzerInjectionPoint(7);
const v12 = /foo(?<!bar)bazoB/muiy;
FuzzerInjectionPoint(8);
v12.dotAll = v12;
FuzzerInjectionPoint(9);
NaN ?? NaN;
FuzzerInjectionPoint(10);
v11 = v12;
FuzzerInjectionPoint(11);
const v15 = {};
FuzzerInjectionPoint(12);
v15.a = v15;
FuzzerInjectionPoint(13);
v15.c = v15;
FuzzerInjectionPoint(14);
gc(v15);
FuzzerInjectionPoint(15);