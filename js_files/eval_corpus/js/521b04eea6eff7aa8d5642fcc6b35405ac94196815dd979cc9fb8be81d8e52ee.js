
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a6 >>> a6;
FuzzerInjectionPoint(10);
    if (!a8) {
FuzzerInjectionPoint(11);
        arguments[256];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f13() {
FuzzerInjectionPoint(15);
    const v15 = new F4(257, 12, "p");
FuzzerInjectionPoint(16);
    const t15 = v15.constructor;
FuzzerInjectionPoint(17);
    new t15("p", f1, f0);
FuzzerInjectionPoint(18);
    return f13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f13();
FuzzerInjectionPoint(21);
f13();
FuzzerInjectionPoint(22);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f22(a23, a24) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(25);
    v18();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v21.toString = f22;
FuzzerInjectionPoint(28);
class C26 extends Set {

    [v21] = v21;

}