
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7943941398079061,0.06354254809148985,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            Set == v0;
FuzzerInjectionPoint(6);
            return f4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v6 = f4();
FuzzerInjectionPoint(9);
        const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
        function f8(a9, a10) {
FuzzerInjectionPoint(11);
            %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        v7.toString = f8;
FuzzerInjectionPoint(14);
        class C11 extends Set {

            [v7] = v7;

        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();