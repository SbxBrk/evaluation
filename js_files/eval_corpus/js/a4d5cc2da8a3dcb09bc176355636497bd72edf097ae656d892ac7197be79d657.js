
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 25; v3++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        Reflect.construct(gc, [], this);
FuzzerInjectionPoint(6);
    }

}