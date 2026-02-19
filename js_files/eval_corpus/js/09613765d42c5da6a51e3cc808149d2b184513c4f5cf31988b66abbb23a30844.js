
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = 268435456;
FuzzerInjectionPoint(5);
    t0(54109, a4, F2);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    const v6 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v6(v6); } catch (e) {}
FuzzerInjectionPoint(9);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
        const v13 = -4096;
FuzzerInjectionPoint(11);
        return v13 % v13;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(15);
new F2(0, ...v17);
FuzzerInjectionPoint(16);