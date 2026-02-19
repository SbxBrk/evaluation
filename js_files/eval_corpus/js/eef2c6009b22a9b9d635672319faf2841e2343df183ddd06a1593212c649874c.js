
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v10 = new WeakMap();
FuzzerInjectionPoint(4);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(6);
        try { new a13(this, C11, v10); } catch (e) {}
FuzzerInjectionPoint(7);
        v10.set(this);
FuzzerInjectionPoint(8);
        gc();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v19 = new C11(C11);
FuzzerInjectionPoint(12);
const t11 = v19.constructor;
FuzzerInjectionPoint(13);
new t11();