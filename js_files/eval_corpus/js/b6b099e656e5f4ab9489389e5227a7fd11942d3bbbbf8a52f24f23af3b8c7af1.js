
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
            v8 - v8;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    const v10 = new C4();
FuzzerInjectionPoint(11);
    try { v10.o(); } catch (e) {}
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(16);
        this.e(a14, this);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
    }

    e = f0;

}
FuzzerInjectionPoint(21);
new C12(C12, f0);
FuzzerInjectionPoint(22);
new C12(f0, f0);