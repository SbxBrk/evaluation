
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
        v11.add().add(BigUint64Array);
FuzzerInjectionPoint(8);
        const v14 = { [-2]: v11 };
FuzzerInjectionPoint(9);
        const t8 = d8.serializer.serialize;
FuzzerInjectionPoint(10);
        t8(v14);
FuzzerInjectionPoint(11);
        return C10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    this.constructor = f5;
FuzzerInjectionPoint(14);
    const v19 = this.constructor;
FuzzerInjectionPoint(15);
    try { v19(); } catch (e) {}
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F0();