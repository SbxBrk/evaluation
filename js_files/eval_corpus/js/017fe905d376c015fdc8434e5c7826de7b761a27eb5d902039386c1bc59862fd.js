
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,-268435456,64,239844177,-3];
FuzzerInjectionPoint(2);
const v1 = [-1028556767,-4096,9007199254740991,22409,-12];
FuzzerInjectionPoint(3);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(5);
        try { a4.concat(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
new C2(v0);
FuzzerInjectionPoint(10);
new C2(v1);
FuzzerInjectionPoint(11);
function F12(a14, a15) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    const v16 = this.constructor;
FuzzerInjectionPoint(14);
    try { new v16(); } catch (e) {}
FuzzerInjectionPoint(15);
    a15 << a15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = new F12(1e-15);
FuzzerInjectionPoint(18);
const t17 = v19.constructor;
FuzzerInjectionPoint(19);
new t17();