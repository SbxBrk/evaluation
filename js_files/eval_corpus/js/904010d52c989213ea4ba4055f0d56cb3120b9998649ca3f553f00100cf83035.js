
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        class C10 extends Set {

        }
FuzzerInjectionPoint(6);
        const v11 = new C10();
FuzzerInjectionPoint(7);
        v11.add().add(BigUint64Array).delete();
FuzzerInjectionPoint(8);
        const v15 = { [-2]: v11 };
FuzzerInjectionPoint(9);
        const t8 = d8.serializer.serialize;
FuzzerInjectionPoint(10);
        t8(v15);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    this.constructor = f5;
FuzzerInjectionPoint(13);
    const v20 = this.constructor;
FuzzerInjectionPoint(14);
    try { v20(); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();