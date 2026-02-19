
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -2147483647;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2(a4, a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    if (!a12) {
FuzzerInjectionPoint(10);
        Object.defineProperty(a13, a12, { set: f1 });
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v14 = new WebAssembly.Global({ value: "f64", mutable: false }, 2.0524269888747348e+307);
FuzzerInjectionPoint(13);
    -2147483647 < F2;
FuzzerInjectionPoint(14);
    b = v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f17() {
FuzzerInjectionPoint(17);
    new F8(257, 12, "p");
FuzzerInjectionPoint(18);
    return f17;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v20 = f17();
FuzzerInjectionPoint(21);
f17();
FuzzerInjectionPoint(22);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f24(a25, a26) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(25);
    v20();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v23.toString = f24;
FuzzerInjectionPoint(28);
class C28 extends Set {

    [v23] = v23;

}