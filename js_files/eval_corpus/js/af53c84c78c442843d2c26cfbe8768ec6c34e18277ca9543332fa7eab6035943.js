
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [] >= WeakMap;
FuzzerInjectionPoint(2);
let v3 = undefined;
FuzzerInjectionPoint(3);
/[^l[^123]?]/mdvy;
FuzzerInjectionPoint(4);
function F5() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v7 = this.constructor;
FuzzerInjectionPoint(7);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    for (let i11 = 0, i12 = 10; i11 < i12; i11++) {
FuzzerInjectionPoint(9);
        v3 &= v2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F5();
FuzzerInjectionPoint(13);