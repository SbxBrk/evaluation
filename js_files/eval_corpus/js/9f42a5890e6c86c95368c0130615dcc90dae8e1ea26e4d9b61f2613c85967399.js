
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        let v3;
FuzzerInjectionPoint(4);
        try { v3 = this(); } catch (e) {}
FuzzerInjectionPoint(5);
        try { v3(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

    static [-2.0];

}