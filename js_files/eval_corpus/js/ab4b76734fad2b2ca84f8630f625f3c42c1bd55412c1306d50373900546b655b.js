
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/1p/musgiy;
FuzzerInjectionPoint(2);
/F+/mv;
FuzzerInjectionPoint(3);
class C6 {

    constructor(a8) {
FuzzerInjectionPoint(5);
        function F9(a11) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            const v12 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.g = 64;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        new F9(64, a8);
FuzzerInjectionPoint(12);
        new F9();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
try { C6.toString(); } catch (e) {}
FuzzerInjectionPoint(16);
new C6(64);
FuzzerInjectionPoint(17);
function f23(a24, a25, a26) {
FuzzerInjectionPoint(18);
    return f23;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
gc({});