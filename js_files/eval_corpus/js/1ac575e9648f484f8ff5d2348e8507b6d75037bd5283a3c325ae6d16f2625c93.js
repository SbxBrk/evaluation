
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        get b() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    function f3() {
FuzzerInjectionPoint(8);
        function f5(a6) {
FuzzerInjectionPoint(9);
            const v7 = a6 & a6;
FuzzerInjectionPoint(10);
            -v7;
FuzzerInjectionPoint(11);
            return v7;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f5(-4294967295);
FuzzerInjectionPoint(14);
        return v2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f3();
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v11 = f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f15(a16, a17) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(24);
    v11();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v14.toString = f15;
FuzzerInjectionPoint(27);
class C19 extends Set {

    [v14] = v14;

}