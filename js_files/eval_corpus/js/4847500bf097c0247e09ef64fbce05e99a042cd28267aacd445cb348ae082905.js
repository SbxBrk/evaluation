
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [279544.0736004212,0.0,-2.266350363127394];
FuzzerInjectionPoint(2);
function F1(a3) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v4 = a3 ?? a3;
FuzzerInjectionPoint(5);
    const v5 = this.constructor;
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
        v0[a3];
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { new v5(v4); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F1(F1);
FuzzerInjectionPoint(13);
class C14 extends F1 {

}
FuzzerInjectionPoint(15);
new C14();