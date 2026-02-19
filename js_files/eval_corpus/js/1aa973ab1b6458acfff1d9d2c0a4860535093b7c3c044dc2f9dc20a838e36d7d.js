
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
const v5 = new WeakMap();
FuzzerInjectionPoint(6);
const v6 = v5.set(F0);
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        const v11 = this.constructor;
FuzzerInjectionPoint(10);
        try { new v11(v6); } catch (e) {}
FuzzerInjectionPoint(11);
        const v14 = v5.set(v5).set(v3);
FuzzerInjectionPoint(12);
        v14.delete(v14);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C7();