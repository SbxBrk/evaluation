
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /xyz?q[^123]p[NX]+/mudsi;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f7(a8, a9) {
FuzzerInjectionPoint(5);
        const v11 = new Date();
FuzzerInjectionPoint(6);
        v11.timeZone = v0;
FuzzerInjectionPoint(7);
        v11.toLocaleTimeString(1073741825, v11);
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    this.constructor = f7;
FuzzerInjectionPoint(11);
    const v13 = this.constructor;
FuzzerInjectionPoint(12);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F2(v0, 1073741825, v0);
FuzzerInjectionPoint(15);