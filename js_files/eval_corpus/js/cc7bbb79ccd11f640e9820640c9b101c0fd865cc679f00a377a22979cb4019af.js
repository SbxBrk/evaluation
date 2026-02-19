
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /O/mdvg;
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(6);
    this.g = a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F2(24752);
FuzzerInjectionPoint(9);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
    const v14 = { g: a10, [a13]: v1, 264253359: F2, ...a10 };
FuzzerInjectionPoint(11);
    return a11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9(v8);
FuzzerInjectionPoint(14);
f9(F2, f9, v8, v1);
FuzzerInjectionPoint(15);