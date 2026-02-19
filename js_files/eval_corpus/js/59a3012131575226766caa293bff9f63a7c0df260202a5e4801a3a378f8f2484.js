
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = WeakSet.prototype;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = [WeakRef,WeakRef,WeakRef];
FuzzerInjectionPoint(6);
const v7 = new Uint8Array();
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    try { a9.map(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v12 = a9[16];
FuzzerInjectionPoint(10);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(11);
        if (!WeakRef) {
FuzzerInjectionPoint(12);
            v7[v2] &&= -1924567603;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v17 = { g: v12, [WeakRef]: f4 };
FuzzerInjectionPoint(15);
        return a14;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f13();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(21);
        this.e(v5);
FuzzerInjectionPoint(22);
        this.e(a21);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(24);
        f8(this);
FuzzerInjectionPoint(25);
    }

    e = f8;

}
FuzzerInjectionPoint(28);
new C19(v7);