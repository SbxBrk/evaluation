
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v5 = Array(65537);
FuzzerInjectionPoint(3);
    v5.fill(0);
FuzzerInjectionPoint(4);
    v5.push(65537);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f11(a12, a13) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(12);
    v8();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v10.toString = f11;
FuzzerInjectionPoint(15);
class C15 extends Set {

    [v10] = v10;

}