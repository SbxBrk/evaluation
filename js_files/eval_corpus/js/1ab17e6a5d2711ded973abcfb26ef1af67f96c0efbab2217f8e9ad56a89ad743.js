
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
for (const v5 of C0.toString()) {
FuzzerInjectionPoint(6);
    Date.parse(v5);
FuzzerInjectionPoint(7);
}