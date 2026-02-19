
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = this?.constructor;
FuzzerInjectionPoint(4);
    try { new v6(a5); } catch (e) {}
FuzzerInjectionPoint(5);
    this.b = a5;
FuzzerInjectionPoint(6);
    this.a = a5;
FuzzerInjectionPoint(7);
    this.e = -4294967297n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = new F3(F3);
FuzzerInjectionPoint(10);
new F3(-429249160n);
FuzzerInjectionPoint(11);
const v10 = new F3();
FuzzerInjectionPoint(12);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(13);
    a13[Symbol.toStringTag] = 7n;
FuzzerInjectionPoint(14);
    const v18 = a13?.b;
FuzzerInjectionPoint(15);
    try { new v18(); } catch (e) {}
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f11(7n, v8);
FuzzerInjectionPoint(18);
f11(7n, v8, v10);
FuzzerInjectionPoint(19);