
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    2 = C2;

    [10] = Array;

}
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
new C2();