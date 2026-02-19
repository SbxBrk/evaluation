
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Math.toString = f0;
FuzzerInjectionPoint(8);
const v7 = Date().constructor;
FuzzerInjectionPoint(9);
try { v7.fromCodePoint(Math); } catch (e) {}
FuzzerInjectionPoint(10);