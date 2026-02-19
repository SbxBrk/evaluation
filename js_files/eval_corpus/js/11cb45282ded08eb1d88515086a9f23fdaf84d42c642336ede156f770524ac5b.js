
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-5.0,1.7976931348623157e+308,-68.38787009992143];
FuzzerInjectionPoint(2);
const v3 = Array(17601);
FuzzerInjectionPoint(3);
v3[15689] = v0;
FuzzerInjectionPoint(4);
JSON.stringify(v3);
FuzzerInjectionPoint(5);