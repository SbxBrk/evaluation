
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

}
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
class C4 {

    static {
FuzzerInjectionPoint(8);
        gc();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
constructor();
FuzzerInjectionPoint(12);
function F10() {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    const v12 = this.constructor;
FuzzerInjectionPoint(15);
    try { new v12(); } catch (e) {}
FuzzerInjectionPoint(16);
    this.d = 4;
FuzzerInjectionPoint(17);
    this.e = 4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F10();
FuzzerInjectionPoint(20);
class C16 extends F10 {

    h;

}
FuzzerInjectionPoint(23);
new C16();