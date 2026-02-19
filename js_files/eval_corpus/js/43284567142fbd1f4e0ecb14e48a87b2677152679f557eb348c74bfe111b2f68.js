
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C13 extends WeakMap {

    static m(a15, a16, a17) {
FuzzerInjectionPoint(3);
        for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(4);
            [...v18];
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

}