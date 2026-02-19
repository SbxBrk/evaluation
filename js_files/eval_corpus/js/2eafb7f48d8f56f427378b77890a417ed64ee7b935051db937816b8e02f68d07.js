
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        const v11 = this.constructor;
FuzzerInjectionPoint(9);
        let v12;
FuzzerInjectionPoint(10);
        try { v12 = new v11(C7, this, v6, v11); } catch (e) {}
FuzzerInjectionPoint(11);
        this.e(v12);
FuzzerInjectionPoint(12);
    }

    e = f0;

}
FuzzerInjectionPoint(15);
new C7(f0, f0);