
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        this.__proto__ = null;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C1();