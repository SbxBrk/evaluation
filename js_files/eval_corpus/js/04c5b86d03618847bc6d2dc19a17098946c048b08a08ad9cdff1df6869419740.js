
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -33822;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    ("p").substr(v0);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
const v6 = f2();
FuzzerInjectionPoint(9);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(12);
    v6();
FuzzerInjectionPoint(13);
    return a10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v8.toString = f9;
FuzzerInjectionPoint(16);
class C13 extends Set {

    [v8] = v8;

}