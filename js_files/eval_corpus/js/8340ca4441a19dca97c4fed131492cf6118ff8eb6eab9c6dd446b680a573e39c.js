
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = 65536n === 65536n;
FuzzerInjectionPoint(4);
    let [v5] = v1;
FuzzerInjectionPoint(5);
    const v9 = {

        [v4](a7, a8) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f13(a14, a15) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(16);
    v10();
FuzzerInjectionPoint(17);
    return a15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v12.toString = f13;
FuzzerInjectionPoint(20);
class C17 extends Set {

    [v12] = v12;

}