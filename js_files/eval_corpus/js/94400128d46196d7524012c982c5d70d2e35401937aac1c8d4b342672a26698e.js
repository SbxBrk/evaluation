
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
const v2 = v1.profile(this, this, v1);
FuzzerInjectionPoint(3);
v2 ?? v2;
FuzzerInjectionPoint(4);
v1.profileEnd();
FuzzerInjectionPoint(5);
("bigint").isWellFormed();
FuzzerInjectionPoint(6);