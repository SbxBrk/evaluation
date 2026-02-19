
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = a7.constructor;
FuzzerInjectionPoint(6);
    try { new v9(); } catch (e) {}
FuzzerInjectionPoint(7);
    const v13 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(8);
    const v15 = new DataView(v13);
FuzzerInjectionPoint(9);
    v15.getUint8(a8);
FuzzerInjectionPoint(10);
    return f6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(14);
        const t13 = this.e;
FuzzerInjectionPoint(15);
        t13(0.6604536347082792);
FuzzerInjectionPoint(16);
        this.e(a20);
FuzzerInjectionPoint(17);
        f6(this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(19);
        f6(this);
FuzzerInjectionPoint(20);
    }

    e = f6;

}
FuzzerInjectionPoint(23);
new C17(Int8Array, F2);