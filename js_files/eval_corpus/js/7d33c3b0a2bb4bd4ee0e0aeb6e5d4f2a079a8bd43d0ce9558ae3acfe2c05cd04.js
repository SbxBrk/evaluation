
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const t1 = "10000";
FuzzerInjectionPoint(3);
    t1[2] ^= 9;
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f7(a8, a9) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(11);
    v4();
FuzzerInjectionPoint(12);
    return 9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v6.toString = f7;
FuzzerInjectionPoint(15);
class C11 extends Set {

    [v6] = v6;

}