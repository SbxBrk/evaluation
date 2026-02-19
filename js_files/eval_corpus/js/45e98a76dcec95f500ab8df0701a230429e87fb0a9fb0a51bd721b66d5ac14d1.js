
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { this(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v5(a3); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(8);
new F1(F1, ...v8);
FuzzerInjectionPoint(9);