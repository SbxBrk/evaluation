
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
undefined ?? undefined;
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    const v6 = this.constructor;
FuzzerInjectionPoint(6);
    v6.length = v6;
FuzzerInjectionPoint(7);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2();
FuzzerInjectionPoint(10);
class C9 extends F2 {

}
FuzzerInjectionPoint(12);
const v10 = new C9();
FuzzerInjectionPoint(13);
const t12 = v10.constructor;
FuzzerInjectionPoint(14);
new t12();