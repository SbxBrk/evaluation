
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-90143.40156439622,-1.2263172281215096e+308,-112.31931257755411,-1.7976931348623157e+308,-366.8626798219741,425.23767510562175];
FuzzerInjectionPoint(2);
const v2 = [716084.3718480079];
FuzzerInjectionPoint(3);
const v3 = { [v1]: Date, 519: v2 };
FuzzerInjectionPoint(4);
const v5 = ({}).constructor;
FuzzerInjectionPoint(5);
v5.seal(v3);
FuzzerInjectionPoint(6);
v5.values(v3);
FuzzerInjectionPoint(7);