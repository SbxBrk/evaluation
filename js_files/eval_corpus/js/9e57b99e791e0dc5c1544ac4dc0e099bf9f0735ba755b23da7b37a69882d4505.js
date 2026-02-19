
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 extends F0 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(8);
        [];
FuzzerInjectionPoint(9);
        [];
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C6();
FuzzerInjectionPoint(14);
new C6();