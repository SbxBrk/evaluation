
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        const v10 = new Date(1073741825);
FuzzerInjectionPoint(5);
        function f11(a12) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v10.toString = f11;
FuzzerInjectionPoint(8);
        v10.timeZone = v10;
FuzzerInjectionPoint(9);
        v10.toLocaleTimeString(1073741825, v10);
FuzzerInjectionPoint(10);
        return f6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    this.constructor = f6;
FuzzerInjectionPoint(13);
    const v14 = this.constructor;
FuzzerInjectionPoint(14);
    try { v14(F1, 1073741825, F1, a5); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F1();
FuzzerInjectionPoint(17);