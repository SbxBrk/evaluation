
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = Set[0];
FuzzerInjectionPoint(3);
    const v8 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
                v6++;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return v2;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v8["p"]();
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f14(a15, a16) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(19);
    v11();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C18 extends Set {

    [v13] = v13;

}