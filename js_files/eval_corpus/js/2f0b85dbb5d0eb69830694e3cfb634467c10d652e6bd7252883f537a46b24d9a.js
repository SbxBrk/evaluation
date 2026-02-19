
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        const v11 = new Date();
FuzzerInjectionPoint(5);
        v11.timeZone = -2147483647;
FuzzerInjectionPoint(6);
        v11.toLocaleTimeString(1073741825, v11);
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    this.constructor = f7;
FuzzerInjectionPoint(10);
    const v13 = this.constructor;
FuzzerInjectionPoint(11);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F2(1073741825, -2147483647, F2);
FuzzerInjectionPoint(14);