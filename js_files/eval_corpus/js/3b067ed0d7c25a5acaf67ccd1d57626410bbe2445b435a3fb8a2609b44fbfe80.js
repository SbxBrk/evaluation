
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
            a3.toString = f2;
FuzzerInjectionPoint(6);
            a3 + a6;
FuzzerInjectionPoint(7);
            return F0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f2(f2);
FuzzerInjectionPoint(10);
    } catch(e9) {
FuzzerInjectionPoint(11);
        e9.stack;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);