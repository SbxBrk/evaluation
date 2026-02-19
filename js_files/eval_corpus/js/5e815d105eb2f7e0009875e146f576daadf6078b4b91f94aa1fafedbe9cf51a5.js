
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
    }

}
FuzzerInjectionPoint(7);
const v8 = new C2(v1, C2);
FuzzerInjectionPoint(8);
const v9 = v8.constructor;
FuzzerInjectionPoint(9);
new v9(v9);
FuzzerInjectionPoint(10);
new C2();
FuzzerInjectionPoint(11);
const v12 = new C2();
FuzzerInjectionPoint(12);
const t11 = v12.constructor;
FuzzerInjectionPoint(13);
new t11();