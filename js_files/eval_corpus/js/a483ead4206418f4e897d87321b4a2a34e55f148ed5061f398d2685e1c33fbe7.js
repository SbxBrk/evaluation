
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v8 = C1 ?? a5;
FuzzerInjectionPoint(8);
    function f9(a10, a11) {
FuzzerInjectionPoint(9);
        const v13 = new Date();
FuzzerInjectionPoint(10);
        v13.month = v8;
FuzzerInjectionPoint(11);
        v13.toLocaleTimeString(1073741825, v13);
FuzzerInjectionPoint(12);
        return a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    this.constructor = f9;
FuzzerInjectionPoint(15);
    const v15 = this.constructor;
FuzzerInjectionPoint(16);
    try { v15(f9, F3, v8); } catch (e) {}
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F3();