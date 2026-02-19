
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = new this(); } catch (e) {}
FuzzerInjectionPoint(5);
        try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}