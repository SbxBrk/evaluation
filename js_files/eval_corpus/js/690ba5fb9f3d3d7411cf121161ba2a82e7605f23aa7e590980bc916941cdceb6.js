
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(7);
            return a8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f4();
FuzzerInjectionPoint(10);
    } catch(e10) {
FuzzerInjectionPoint(11);
        e10.stack;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);