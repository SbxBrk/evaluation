
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor().unescape("5vs9K");
FuzzerInjectionPoint(2);
function F5() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = this?.constructor;
FuzzerInjectionPoint(5);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(6);
    this.d = 4;
FuzzerInjectionPoint(7);
    this.f = 4;
FuzzerInjectionPoint(8);
    this.e = 4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F5();
FuzzerInjectionPoint(11);
class C11 extends F5 {

    h;

}
FuzzerInjectionPoint(14);
new C11();