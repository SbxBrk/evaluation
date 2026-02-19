
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 2.0524269888747348e+307);
FuzzerInjectionPoint(4);
    b = v6;
FuzzerInjectionPoint(5);
    b.valueOf();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    new F0();
FuzzerInjectionPoint(9);
    return f9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f9();
FuzzerInjectionPoint(12);
v11();
FuzzerInjectionPoint(13);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f15(a16, a17) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v14.toString = f15;
FuzzerInjectionPoint(19);
class C19 extends Set {

    [v14] = v14;

}