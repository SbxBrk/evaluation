
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f8(a9, a10) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(12);
    v5();
FuzzerInjectionPoint(13);
    return a10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v7.toString = f8;
FuzzerInjectionPoint(16);
class C12 extends Set {

    [v7] = v7;

}