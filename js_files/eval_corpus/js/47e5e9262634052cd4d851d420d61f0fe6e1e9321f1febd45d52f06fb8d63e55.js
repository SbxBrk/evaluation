
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-1.6564385342146826e+308,-2.2337453049208466e+307];
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    parseInt("-2147483649", v1);
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f3();
FuzzerInjectionPoint(8);
v7();
FuzzerInjectionPoint(9);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(12);
    v7();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v9.toString = f10;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v9] = v9;

}