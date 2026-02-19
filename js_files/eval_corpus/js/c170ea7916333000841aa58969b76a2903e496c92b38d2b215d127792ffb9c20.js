
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v1.entries().__proto__.__proto__;
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
const v7 = f2();
FuzzerInjectionPoint(8);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f9(a10, a11) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(11);
    v7();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v8.toString = f9;
FuzzerInjectionPoint(14);
class C13 extends Set {

    [v8] = v8;

}