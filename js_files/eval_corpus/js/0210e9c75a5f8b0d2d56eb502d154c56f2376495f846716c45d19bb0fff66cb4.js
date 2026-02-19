
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4.0;
FuzzerInjectionPoint(2);
class C1 {

    static {
FuzzerInjectionPoint(4);
        v0 = v0 / this;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
JSON.stringify(v0);