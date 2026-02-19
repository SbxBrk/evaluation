
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [-1.6564385342146826e+308,-2.2337453049208466e+307];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return 9007199254740990;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
const v5 = v1--;
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    parseInt("-2147483649", v5);
FuzzerInjectionPoint(9);
    return f7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f7();
FuzzerInjectionPoint(12);
v11();
FuzzerInjectionPoint(13);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f14(a15, a16) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v13.toString = f14;
FuzzerInjectionPoint(19);
class C18 extends Set {

    [v13] = v13;

}