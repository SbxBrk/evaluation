
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { new a6(-1000.0); } catch (e) {}
FuzzerInjectionPoint(4);
    function f8(a9, a10) {
FuzzerInjectionPoint(5);
        const v12 = new Date();
FuzzerInjectionPoint(6);
        v12.timeZone = a4;
FuzzerInjectionPoint(7);
        v12.toLocaleTimeString(1073741825, v12);
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    this.constructor = f8;
FuzzerInjectionPoint(11);
    const v14 = this.constructor;
FuzzerInjectionPoint(12);
    try { v14(a5, a4); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F2(1073741825, 1073741825, F2);
FuzzerInjectionPoint(15);