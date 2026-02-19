
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = ~2.2250738585072014e-308;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v7 = f6();
FuzzerInjectionPoint(7);
        const v13 = {

            b: f6,

            [338](a9) {
FuzzerInjectionPoint(10);
            },

            set d(a11) {
FuzzerInjectionPoint(12);
            },

            65536: f3,

            f: v7,

            get c() {
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f3();
FuzzerInjectionPoint(20);
    with (5) {
FuzzerInjectionPoint(21);
        v1 -= 13;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(27);
f2();