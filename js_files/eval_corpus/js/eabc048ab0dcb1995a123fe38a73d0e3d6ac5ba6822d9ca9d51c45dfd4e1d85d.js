
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    return F0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v4 = f3.constructor;
FuzzerInjectionPoint(10);
const v5 = `
FuzzerInjectionPoint(11);
    let v6;
FuzzerInjectionPoint(12);
    try { v6 = v4(v5, F0); } catch (e) {}
FuzzerInjectionPoint(13);
    Object.defineProperty(F0, C2, { writable: true, configurable: true, value: v6 });
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v5);