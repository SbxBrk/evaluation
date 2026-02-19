
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        v1.set(v1).set(this);
FuzzerInjectionPoint(5);
        gc("async");
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v11 = new C2(C2, v1);
FuzzerInjectionPoint(9);
new C2(v11, v11);