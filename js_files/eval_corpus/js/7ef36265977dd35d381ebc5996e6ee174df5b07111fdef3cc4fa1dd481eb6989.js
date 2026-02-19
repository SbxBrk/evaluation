
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = `
FuzzerInjectionPoint(5);
        const v6 = { __proto__: 1790, __proto__: C1 };
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    return eval(v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f2(1790, f2); } catch (e) {}