
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C2 {

        o(a4) {
FuzzerInjectionPoint(5);
            function f5() {
FuzzerInjectionPoint(6);
                return C2;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            function f7() {
FuzzerInjectionPoint(9);
                return F0;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            Object.defineProperty(Symbol, "constructor", { get: f7 });
FuzzerInjectionPoint(12);
            const t11 = ({ 105: Symbol })[105];
FuzzerInjectionPoint(13);
            t11.constructor = f5;
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    const v10 = new C2();
FuzzerInjectionPoint(17);
    try { v10.o(); } catch (e) {}
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F0();
FuzzerInjectionPoint(20);
new F0();