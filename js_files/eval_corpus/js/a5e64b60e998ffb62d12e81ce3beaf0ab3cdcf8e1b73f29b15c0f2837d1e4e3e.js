
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = (-3.2854647699740696).constructor;
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        return Symbol;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v7.toString = f8;
FuzzerInjectionPoint(8);
    v7.parseInt(v7);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { new F1(-3.2854647699740696, -3.2854647699740696, -3.2854647699740696, F1); } catch (e) {}
FuzzerInjectionPoint(11);