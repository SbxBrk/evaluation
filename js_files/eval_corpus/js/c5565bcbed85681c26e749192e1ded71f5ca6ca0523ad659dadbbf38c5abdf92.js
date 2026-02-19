
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    C0.trunc();
FuzzerInjectionPoint(5);
} catch(e2) {
FuzzerInjectionPoint(6);
    e2.name;
FuzzerInjectionPoint(7);
}