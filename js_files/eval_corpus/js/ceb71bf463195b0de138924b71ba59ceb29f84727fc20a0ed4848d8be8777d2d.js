
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870888,-19265];
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C9 extends F3 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(9);
        super();
FuzzerInjectionPoint(10);
        const v14 = {};
FuzzerInjectionPoint(11);
        v14.g = v0;
FuzzerInjectionPoint(12);
        v14.f = 249.8153206902357;
FuzzerInjectionPoint(13);
        v14.a = this;
FuzzerInjectionPoint(14);
        const v15 = {};
FuzzerInjectionPoint(15);
        v15.g = v0;
FuzzerInjectionPoint(16);
        v15.f = 249.8153206902357;
FuzzerInjectionPoint(17);
        v15.a = a11;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
Int32Array.__proto__ = C9;
FuzzerInjectionPoint(21);
new C9();
FuzzerInjectionPoint(22);
new C9();