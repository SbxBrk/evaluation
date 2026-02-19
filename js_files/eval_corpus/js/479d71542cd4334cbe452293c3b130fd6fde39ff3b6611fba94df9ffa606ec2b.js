
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    SharedArrayBuffer.__proto__ = /\11a/mdsgi;
FuzzerInjectionPoint(3);
    1 + BigInt64Array;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f10(a11, a12) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(11);
    v6();
FuzzerInjectionPoint(12);
    return a11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v9.toString = f10;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v9] = v9;

}