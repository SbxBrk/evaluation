
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3524);
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v9(); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        v2[v11 + v11] = v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F3(F3, F3, F3, v2);
FuzzerInjectionPoint(11);