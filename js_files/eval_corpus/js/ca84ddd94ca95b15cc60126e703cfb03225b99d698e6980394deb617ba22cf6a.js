
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v11(0.7764256697994356, 1, 0.7764256697994356, -785.1610057999825); } catch (e) {}
FuzzerInjectionPoint(5);
    a7 - a7;
FuzzerInjectionPoint(6);
    a9 == a9;
FuzzerInjectionPoint(7);
    a8--;
FuzzerInjectionPoint(8);
    a9 >>> a9;
FuzzerInjectionPoint(9);
    const v17 = a10 | a10;
FuzzerInjectionPoint(10);
    v17 * v17;
FuzzerInjectionPoint(11);
    this.a = 1;
FuzzerInjectionPoint(12);
    this.e = Uint8Array;
FuzzerInjectionPoint(13);
    a8.g = a8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F5(Uint8Array, Uint8Array, Uint8Array, 257);
FuzzerInjectionPoint(16);
new F5();
FuzzerInjectionPoint(17);
class C21 {

}
FuzzerInjectionPoint(19);
new C21();