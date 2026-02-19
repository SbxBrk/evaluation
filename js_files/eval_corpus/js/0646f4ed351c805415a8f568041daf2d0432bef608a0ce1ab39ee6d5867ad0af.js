
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9, a10) {
FuzzerInjectionPoint(7);
    const v11 = a9.constructor;
FuzzerInjectionPoint(8);
    try { new v11(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v15 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(10);
    const v17 = new DataView(v15);
FuzzerInjectionPoint(11);
    v17.getFloat64(DataView);
FuzzerInjectionPoint(12);
    return f8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(16);
        const v23 = this.e;
FuzzerInjectionPoint(17);
        try { v23(a21); } catch (e) {}
FuzzerInjectionPoint(18);
        const v25 = this.e;
FuzzerInjectionPoint(19);
        v25(0.6604536347082792);
FuzzerInjectionPoint(20);
        const v27 = v25(0.6604536347082792);
FuzzerInjectionPoint(21);
        v27.g = v27;
FuzzerInjectionPoint(22);
        const t21 = this.e(a22);
FuzzerInjectionPoint(23);
        const v29 = t21(a21);
FuzzerInjectionPoint(24);
        v29.g(v29);
FuzzerInjectionPoint(25);
        f8(this);
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(27);
        f8(this);
FuzzerInjectionPoint(28);
    }

    e = f8;

}
FuzzerInjectionPoint(31);
const v33 = new C19(C0, -10);
FuzzerInjectionPoint(32);
v33.e(C0);
FuzzerInjectionPoint(33);
new C19(Int8Array, F4);