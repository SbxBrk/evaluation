
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    if (!(1073741824 >= 1073741824)) {
FuzzerInjectionPoint(3);
        function F3(a5, a6) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return 1073741824;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(11);
        const v11 = this.constructor;
FuzzerInjectionPoint(12);
        try { new v11(); } catch (e) {}
FuzzerInjectionPoint(13);
        f0();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C7();