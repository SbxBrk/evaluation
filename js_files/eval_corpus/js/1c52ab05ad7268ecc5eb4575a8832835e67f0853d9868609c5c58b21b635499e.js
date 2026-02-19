
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
v0[7] = v0;
FuzzerInjectionPoint(3);
const v1 = [0];
FuzzerInjectionPoint(4);
const t3 = v1.__proto__;
FuzzerInjectionPoint(5);
t3[7] = v1;
FuzzerInjectionPoint(6);
v0.pop().pop();
FuzzerInjectionPoint(7);