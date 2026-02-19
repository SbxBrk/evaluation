
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v7 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v7(a6, 8.380593020132356, 8.380593020132356); } catch (e) {}
FuzzerInjectionPoint(7);
    a4.b;
FuzzerInjectionPoint(8);
    a4.hasOwnProperty();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = new F2(C1);
FuzzerInjectionPoint(11);
new F2(v11, C1, v11);