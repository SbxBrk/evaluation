
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[3] = v0;
FuzzerInjectionPoint(3);
({ __proto__: v0 }).indexOf(v0);
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return 0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    if (!a11) {
FuzzerInjectionPoint(10);
        Object.defineProperty(a12, a11, { set: f4 });
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13() {
FuzzerInjectionPoint(14);
    const v15 = new F7(257, 12, "p");
FuzzerInjectionPoint(15);
    const t14 = v15.constructor;
FuzzerInjectionPoint(16);
    new t14(v15, 0, "p");
FuzzerInjectionPoint(17);
    return f13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = f13();
FuzzerInjectionPoint(20);
v18();
FuzzerInjectionPoint(21);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f22(a23, a24) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(24);
    v18();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v21.toString = f22;
FuzzerInjectionPoint(27);
class C26 extends Set {

    [v21] = v21;

}