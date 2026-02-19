
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740992,-290633843];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            return a4.slice(a5);
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v7.p(v0);
FuzzerInjectionPoint(9);
    v7["p"]("p");
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f14(a15, a16) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(17);
    v12();
FuzzerInjectionPoint(18);
    return a15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f14();
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C19 extends Set {

    [v13] = v13;

}