
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v4 = Array();
FuzzerInjectionPoint(5);
Object.defineProperty(v4, 38, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(6);
v4[103] = 3;
FuzzerInjectionPoint(7);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Object.defineProperty(a7, 78, { value: C1 });
FuzzerInjectionPoint(10);
    try { a7.fill(); } catch (e) {}
FuzzerInjectionPoint(11);
    v4.concat();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F5(v4);