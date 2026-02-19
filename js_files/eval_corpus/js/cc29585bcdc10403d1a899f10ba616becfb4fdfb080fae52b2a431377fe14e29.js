
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
            with (/\11/msgiy) {
FuzzerInjectionPoint(9);
                for (let v10 = 0; v10 < 12; v10++) {
FuzzerInjectionPoint(10);
                    let v11;
FuzzerInjectionPoint(11);
                    try { v11 = a4(); } catch (e) {}
FuzzerInjectionPoint(12);
                    v11 ?? v11;
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return a8;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(19);
    this.a = a3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F1();
FuzzerInjectionPoint(22);