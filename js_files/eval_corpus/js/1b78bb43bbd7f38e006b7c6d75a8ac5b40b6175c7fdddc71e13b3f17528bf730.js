
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        268435439 && !Set;
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f2();
FuzzerInjectionPoint(9);
const v7 = f2();
FuzzerInjectionPoint(10);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(13);
    v6();
FuzzerInjectionPoint(14);
    return a11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v8.toString = f9;
FuzzerInjectionPoint(17);
class C13 extends Set {

    [v8] = v7;

}