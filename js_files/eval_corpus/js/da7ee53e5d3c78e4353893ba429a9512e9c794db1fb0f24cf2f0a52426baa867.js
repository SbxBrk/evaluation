
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    if (!a9) {
FuzzerInjectionPoint(7);
        Object.defineProperty(a10, a9, { set: f2 });
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f11() {
FuzzerInjectionPoint(11);
    const v13 = new F5(257, 12, "p");
FuzzerInjectionPoint(12);
    const v14 = v13?.constructor;
FuzzerInjectionPoint(13);
    const t12 = v13.constructor;
FuzzerInjectionPoint(14);
    new t12(0, -0.0, v14);
FuzzerInjectionPoint(15);
    return f11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = f11();
FuzzerInjectionPoint(18);
v17();
FuzzerInjectionPoint(19);
const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f21(a22, a23) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(22);
    v17();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v20.toString = f21;
FuzzerInjectionPoint(25);
class C25 extends Set {

    [v20] = v20;

}