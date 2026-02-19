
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
new C2();
FuzzerInjectionPoint(9);
const v12 = new C2();
FuzzerInjectionPoint(10);
const t9 = v12.constructor;
FuzzerInjectionPoint(11);
new t9();