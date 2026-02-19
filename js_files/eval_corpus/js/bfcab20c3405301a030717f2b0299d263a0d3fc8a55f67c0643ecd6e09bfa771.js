
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const t4 = a3.constructor;
FuzzerInjectionPoint(6);
    new t4(a3);
FuzzerInjectionPoint(7);
    Object.defineProperty(C0, a3, { writable: true, configurable: true, value: a3 });
FuzzerInjectionPoint(8);
    return C0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v1.constructor = f2;
FuzzerInjectionPoint(11);
function F6(a8, a9) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    function f10(a11) {
FuzzerInjectionPoint(14);
        return C0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    a8.toString = f10;
FuzzerInjectionPoint(17);
    const v12 = a8.constructor;
FuzzerInjectionPoint(18);
    try { v12(this); } catch (e) {}
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F6(v1);