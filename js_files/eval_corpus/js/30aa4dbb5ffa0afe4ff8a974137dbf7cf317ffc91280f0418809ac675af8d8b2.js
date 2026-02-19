
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const t1 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy.multiline.constructor;
FuzzerInjectionPoint(3);
    t1();
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f9(a10, a11) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(11);
    v6();
FuzzerInjectionPoint(12);
    return a11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C13 extends Set {

    [v8] = v8;

}