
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
        v11.timeZone = a4;
FuzzerInjectionPoint(6);
        return v11.toLocaleTimeString(1073741825, v11);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    this.constructor = f7;
FuzzerInjectionPoint(9);
    const v13 = this.constructor;
FuzzerInjectionPoint(10);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F2(1000000.0);
FuzzerInjectionPoint(13);