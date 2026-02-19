
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [4294967295n];

}
FuzzerInjectionPoint(4);
new C1();