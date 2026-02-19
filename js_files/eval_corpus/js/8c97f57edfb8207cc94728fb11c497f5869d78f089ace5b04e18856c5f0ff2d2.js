
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2275;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v8(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v13 = ("undefined").constructor.fromCharCode(64213, v0).normalize(a6, this);
FuzzerInjectionPoint(7);
    v0++;
FuzzerInjectionPoint(8);
    v13.normalize();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F2();
FuzzerInjectionPoint(11);