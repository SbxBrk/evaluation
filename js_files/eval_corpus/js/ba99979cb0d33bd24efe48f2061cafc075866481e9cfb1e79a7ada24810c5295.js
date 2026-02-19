
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ([-865879.4747004735])[([4,-61572,9,1957989437,1073741824,128,-2]).at()];
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f0();
FuzzerInjectionPoint(6);
v5();
FuzzerInjectionPoint(7);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f9(a10, a11) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(10);
    v5();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v8.toString = f9;
FuzzerInjectionPoint(13);
class C13 extends Set {

    [v8] = v8;

}