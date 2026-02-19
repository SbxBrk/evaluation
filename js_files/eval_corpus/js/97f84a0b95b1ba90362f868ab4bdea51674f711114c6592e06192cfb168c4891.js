
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        const v6 = v1.set(v1);
FuzzerInjectionPoint(5);
        v6.delete(v6);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2(WeakMap, v1);
FuzzerInjectionPoint(9);
const v11 = new Int8Array(1014794595);
FuzzerInjectionPoint(10);
new C2(v11, 1014794595);