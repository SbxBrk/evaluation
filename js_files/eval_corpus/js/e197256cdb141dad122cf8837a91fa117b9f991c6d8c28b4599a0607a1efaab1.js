
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
let v2 = 447;
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array(16);
FuzzerInjectionPoint(4);
delete v1[12];
FuzzerInjectionPoint(5);
let v8 = --v2;
FuzzerInjectionPoint(6);
Math.log1p(v8);
FuzzerInjectionPoint(7);
++v8;
FuzzerInjectionPoint(8);
-v5;
FuzzerInjectionPoint(9);
Math.tan(v8);
FuzzerInjectionPoint(10);