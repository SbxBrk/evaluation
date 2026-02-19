
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2.toString = f0;
FuzzerInjectionPoint(3);
    try { a2.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(4);
    class C4 {

        o(a6) {
FuzzerInjectionPoint(6);
            const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
            v8 & v8;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    const v10 = new C4();
FuzzerInjectionPoint(11);
    let v11;
FuzzerInjectionPoint(12);
    try { v11 = v10.o(f0); } catch (e) {}
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(17);
        this.e(a14, this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
    }

    e = f0;

}
FuzzerInjectionPoint(22);
new C12(C12, C12);
FuzzerInjectionPoint(23);
new C12();