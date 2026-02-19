
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return f2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v3 = f2();
FuzzerInjectionPoint(7);
        f2();
FuzzerInjectionPoint(8);
        const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
        function f7(a8, a9) {
FuzzerInjectionPoint(10);
            %OptimizeFunctionOnNextCall(v3);
FuzzerInjectionPoint(11);
            v3();
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        v6.toString = f7;
FuzzerInjectionPoint(14);
        class C11 extends Set {

            [v6] = v6;

        }
FuzzerInjectionPoint(17);
    `;
FuzzerInjectionPoint(18);
    return eval(v1);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();