
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        return a8;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f9(a10, a11) {
FuzzerInjectionPoint(7);
        const v13 = new Date();
FuzzerInjectionPoint(8);
        v13.numberingSystem = f6;
FuzzerInjectionPoint(9);
        v13.toLocaleTimeString(1073741825, v13);
FuzzerInjectionPoint(10);
        return f9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    this.constructor = f9;
FuzzerInjectionPoint(13);
    const v15 = this.constructor;
FuzzerInjectionPoint(14);
    try { v15(v15, f6, F1); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F1();
FuzzerInjectionPoint(17);