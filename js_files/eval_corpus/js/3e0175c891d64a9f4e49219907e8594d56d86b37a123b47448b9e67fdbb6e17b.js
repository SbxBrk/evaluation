
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "268435439";
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const t1 = v0.constructor;
FuzzerInjectionPoint(4);
const v4 = new t1("toTimeString");
FuzzerInjectionPoint(5);
JSON.stringify(v4);
FuzzerInjectionPoint(6);