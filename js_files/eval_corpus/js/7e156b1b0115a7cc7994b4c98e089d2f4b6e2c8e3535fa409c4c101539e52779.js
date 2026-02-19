
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f7(a8) {
FuzzerInjectionPoint(9);
        [this,this,f6];
FuzzerInjectionPoint(10);
        with (/\11/msgiy) {
FuzzerInjectionPoint(11);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
                try { C0["m"](); } catch (e) {}
FuzzerInjectionPoint(13);
                continue;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return f7;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(19);
    this.a = a3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F1(F1, C0, C0);