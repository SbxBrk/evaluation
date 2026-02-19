
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            this.isPrototypeOf(WeakMap);
FuzzerInjectionPoint(5);
            this.d = this;
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v6.p();
FuzzerInjectionPoint(10);
    v6["p"]();
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f14(a15, a16) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(18);
    v10();
FuzzerInjectionPoint(19);
    return a15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C18 extends Set {

    [v13] = v13;

}