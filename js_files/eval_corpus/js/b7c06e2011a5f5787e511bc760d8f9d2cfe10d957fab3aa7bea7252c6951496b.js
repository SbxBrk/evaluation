
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    (1 + BigInt64Array).concat(WeakMap);
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1();
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f10(a11, a12) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(10);
    v6();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f10();
FuzzerInjectionPoint(13);
v9.toString = f10;
FuzzerInjectionPoint(14);
class C15 extends Set {

    [v9] = v9;

}