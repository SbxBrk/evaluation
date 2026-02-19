
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\u006071B/usgiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(7);
        const t6 = a7.constructor;
FuzzerInjectionPoint(8);
        t6(v0, C3);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { new C3(v0, undefined, f1); } catch (e) {}