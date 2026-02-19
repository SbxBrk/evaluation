
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v3 = ("zxk").constructor;
FuzzerInjectionPoint(3);
const v4 = v3.fromCharCode(v1);
FuzzerInjectionPoint(4);
const t3 = v3.constructor;
FuzzerInjectionPoint(5);
const v6 = t3(v4);
FuzzerInjectionPoint(6);
const t5 = v6.constructor;
FuzzerInjectionPoint(7);
t5(v6);
FuzzerInjectionPoint(8);