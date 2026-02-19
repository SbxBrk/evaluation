
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = ({}).constructor;
FuzzerInjectionPoint(3);
    ("p").endsWith(v3 ??= "p");
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v6 = f0();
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
f9();
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v8] = v8;

}