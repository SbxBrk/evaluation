
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "268435439";
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const t1 = v1.constructor;
FuzzerInjectionPoint(4);
const v4 = new t1("-9007199254740991");
FuzzerInjectionPoint(5);
JSON.stringify(v4);
FuzzerInjectionPoint(6);