
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    ("p").substring(v1);
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
const v7 = f3();
FuzzerInjectionPoint(8);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f9(a10, a11) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(11);
    v7();
FuzzerInjectionPoint(12);
    return a10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C13 extends Set {

    [v8] = v8;

}