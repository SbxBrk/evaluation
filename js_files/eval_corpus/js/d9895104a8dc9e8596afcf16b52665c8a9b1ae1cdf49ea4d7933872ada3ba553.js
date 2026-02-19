
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v3 = new WeakMap();
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(5);
        const v9 = v3.set(v3).set(v1);
FuzzerInjectionPoint(6);
        v9.delete(v9);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v11 = new C4();
FuzzerInjectionPoint(10);
const t9 = v11.constructor;
FuzzerInjectionPoint(11);
new t9();