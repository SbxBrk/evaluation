
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        const v7 = v1.set(v1).set(this);
FuzzerInjectionPoint(5);
        v7.delete(v7);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v9 = new C2();
FuzzerInjectionPoint(9);
const t8 = v9.constructor;
FuzzerInjectionPoint(10);
const v11 = new t8();
FuzzerInjectionPoint(11);
new C2(v1, v11);