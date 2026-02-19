
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(F0, a3); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 extends F0 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        Object.defineProperty(F0, 1, { value: F0 });
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C6(F0, C6, C6);
FuzzerInjectionPoint(13);
new C6();