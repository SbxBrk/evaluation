
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4) {
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    const v9 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(10);
    v9.register(C0, -256, C6);
FuzzerInjectionPoint(11);
    function f11(a12, a13) {
FuzzerInjectionPoint(12);
        v9.unregister(Date);
FuzzerInjectionPoint(13);
        return a4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v17 = {

        valueOf(a16) {
FuzzerInjectionPoint(17);
            return this;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v17;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v18 = f3(C0);
FuzzerInjectionPoint(23);
function F19(a21, a22, a23) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F19(F1, f3, v18);
FuzzerInjectionPoint(27);
gc();