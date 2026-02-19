
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        const v10 = new Date();
FuzzerInjectionPoint(5);
        v10.timeZone = v10;
FuzzerInjectionPoint(6);
        return v10.toLocaleTimeString(1073741825, v10);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    this.constructor = f6;
FuzzerInjectionPoint(9);
    const v12 = this.constructor;
FuzzerInjectionPoint(10);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F1(1073741825, 1073741825, F1);
FuzzerInjectionPoint(13);