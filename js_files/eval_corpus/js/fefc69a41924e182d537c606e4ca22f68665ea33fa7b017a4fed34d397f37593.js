
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    get a() {
FuzzerInjectionPoint(3);
        const v3 = super[-47523];
FuzzerInjectionPoint(4);
        delete v3[v3];
FuzzerInjectionPoint(5);
    }

}