
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            typeof "object";
FuzzerInjectionPoint(5);
            return "object";
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v7.p(f1, v7, f1, f1);
FuzzerInjectionPoint(9);
    v7.p(v7, Set);
FuzzerInjectionPoint(10);
    return Set;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f13(a14, a15) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
    f1();
FuzzerInjectionPoint(18);
    return a15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v12.toString = f13;
FuzzerInjectionPoint(21);
class C17 extends Set {

    [v12] = v12;

}