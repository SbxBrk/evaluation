
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function F15(a17, a18, a19) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f20() {
FuzzerInjectionPoint(6);
        return F15;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f21(a22) {
FuzzerInjectionPoint(9);
        const v23 = /\11/msgiy;
FuzzerInjectionPoint(10);
        with (v23) {
FuzzerInjectionPoint(11);
            C3 = C3;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v23;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f20, set: f21 });
FuzzerInjectionPoint(16);
    this.a = a17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F15(255, BigInt64Array, -10);