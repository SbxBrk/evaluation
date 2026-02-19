
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v6 = `
FuzzerInjectionPoint(6);
        let [...v7] = C1;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    const v8 = v6.toUpperCase(a5, v6);
FuzzerInjectionPoint(9);
    try { eval(v8); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F2(C1, F2);