
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v5 = constructor().Intl;
FuzzerInjectionPoint(5);
    const v6 = `
FuzzerInjectionPoint(6);
        const v7 = {};
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    const t7 = v5.NumberFormat;
FuzzerInjectionPoint(9);
    t7().formatRange(0.0600285111807336, v6);
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
C0.toString = f1;
FuzzerInjectionPoint(13);
const v12 = C0.toString;
FuzzerInjectionPoint(14);
try { v12.call(); } catch (e) {}