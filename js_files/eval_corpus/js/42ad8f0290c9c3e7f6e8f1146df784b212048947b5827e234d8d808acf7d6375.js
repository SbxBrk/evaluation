
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "268435439";
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const t1 = v0.constructor;
FuzzerInjectionPoint(4);
const v3 = new t1();
FuzzerInjectionPoint(5);
v3.valueOf = v1;
FuzzerInjectionPoint(6);
JSON.stringify(v3);
FuzzerInjectionPoint(7);