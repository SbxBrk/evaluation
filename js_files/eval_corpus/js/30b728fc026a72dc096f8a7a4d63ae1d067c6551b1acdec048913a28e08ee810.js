
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    Math.log2(C3.g);
FuzzerInjectionPoint(5);
    return f5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f5();
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f15(a16, a17) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(12);
    v11();
FuzzerInjectionPoint(13);
    return a17;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v14.toString = f15;
FuzzerInjectionPoint(16);
class C19 extends Set {

    [v14] = v14;

}
FuzzerInjectionPoint(19);
(-1494743821) ** -1494743821;