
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
        function f11(a12) {
FuzzerInjectionPoint(6);
            this(1073741825, f11);
FuzzerInjectionPoint(7);
            return a4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v10.toString = f11;
FuzzerInjectionPoint(10);
        v10.calendar = v10;
FuzzerInjectionPoint(11);
        v10.toLocaleTimeString(1073741825, v10);
FuzzerInjectionPoint(12);
        return Date;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    this.constructor = f6;
FuzzerInjectionPoint(15);
    const v16 = this.constructor;
FuzzerInjectionPoint(16);
    try { v16(); } catch (e) {}
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F1(1073741825, 1073741825, 1073741825);
FuzzerInjectionPoint(19);