
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
const v2 = [C1,C1,C1,C1];
FuzzerInjectionPoint(6);
v2[2145] = C0;
FuzzerInjectionPoint(7);
v2[2736] = C1;