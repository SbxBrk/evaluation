
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7494214849775932,316216.4987450703,0.04852595334522636,0.7110484197614129,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        return F1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
        with (/\11/msgiy) {
FuzzerInjectionPoint(9);
            a4 **= v0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(14);
    this.a = a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F1();
FuzzerInjectionPoint(17);