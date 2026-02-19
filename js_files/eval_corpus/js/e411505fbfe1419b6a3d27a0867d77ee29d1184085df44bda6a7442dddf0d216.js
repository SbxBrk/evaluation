
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    (3n).valueOf(v2.has(v2));
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f9(a10, a11) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(11);
    v6();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v8.toString = f9;
FuzzerInjectionPoint(14);
class C13 extends Set {

    [v8] = v8;

}