
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v5 = Array(65537);
FuzzerInjectionPoint(3);
    v5.f = v5;
FuzzerInjectionPoint(4);
    v5.fill(-9007199254740990);
FuzzerInjectionPoint(5);
    v5.push(65537);
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f11(a12, a13) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(13);
    v8();
FuzzerInjectionPoint(14);
    return a13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v10.toString = f11;
FuzzerInjectionPoint(17);
class C15 extends Set {

    [v10] = v10;

}