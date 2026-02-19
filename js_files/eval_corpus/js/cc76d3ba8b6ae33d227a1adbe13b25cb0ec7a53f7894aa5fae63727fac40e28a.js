
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-865879.4747004735];
FuzzerInjectionPoint(2);
const v3 = v1.__proto__;
FuzzerInjectionPoint(3);
v3[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(4);
const v5 = Array();
FuzzerInjectionPoint(5);
v5[80] = 1.2772527585004824e+308;
FuzzerInjectionPoint(6);
v5.concat(Array, v3, v1, 1.2772527585004824e+308);
FuzzerInjectionPoint(7);