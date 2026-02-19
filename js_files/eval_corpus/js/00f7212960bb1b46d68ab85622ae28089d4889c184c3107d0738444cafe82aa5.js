
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static e;

}
FuzzerInjectionPoint(4);
class C1 extends C0 {

    static set e(a3) {
FuzzerInjectionPoint(6);
        for (const v4 in a3) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
C1.e = C1;