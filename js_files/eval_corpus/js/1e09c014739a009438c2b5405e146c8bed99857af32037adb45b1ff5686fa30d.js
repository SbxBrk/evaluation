
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a4.toString = f2;
FuzzerInjectionPoint(3);
    try { a4.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
    return v7 / v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(9);
        try { this.e(188, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    }

    e = f2;

}
FuzzerInjectionPoint(14);
new C9();
FuzzerInjectionPoint(15);
new C9(Uint32Array, 188);