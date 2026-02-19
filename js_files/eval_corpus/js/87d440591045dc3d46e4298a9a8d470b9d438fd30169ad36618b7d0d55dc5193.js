
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    set f(a4) {
FuzzerInjectionPoint(3);
        throw a4;
FuzzerInjectionPoint(4);
    }

    6 = NaN;

}
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
function F8(a10, a11, a12) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F8(C2);
FuzzerInjectionPoint(13);
new F8();
FuzzerInjectionPoint(14);
function F20(a22, a23, a24, a25) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    const v26 = this.constructor;
FuzzerInjectionPoint(17);
    try { new v26(0.7764256697994356); } catch (e) {}
FuzzerInjectionPoint(18);
    a22 - a22;
FuzzerInjectionPoint(19);
    a23--;
FuzzerInjectionPoint(20);
    a24 >>> a24;
FuzzerInjectionPoint(21);
    const v31 = a25 | a25;
FuzzerInjectionPoint(22);
    v31 * v31;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F20(Uint8Array, Uint8Array);
FuzzerInjectionPoint(25);
new F20();
FuzzerInjectionPoint(26);
class C35 {

}