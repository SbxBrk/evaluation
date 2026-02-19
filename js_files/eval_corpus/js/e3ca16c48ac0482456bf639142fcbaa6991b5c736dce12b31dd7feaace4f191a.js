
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
        function f12() {
FuzzerInjectionPoint(6);
            return 0.7853951183190838;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        Object.defineProperty(v11, "formatMatcher", { configurable: true, get: f12 });
FuzzerInjectionPoint(9);
        v11.toLocaleTimeString(1073741825, v11);
FuzzerInjectionPoint(10);
        return 0.7853951183190838;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    this.constructor = f7;
FuzzerInjectionPoint(13);
    const v14 = this.constructor;
FuzzerInjectionPoint(14);
    try { v14(); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F2();
FuzzerInjectionPoint(17);