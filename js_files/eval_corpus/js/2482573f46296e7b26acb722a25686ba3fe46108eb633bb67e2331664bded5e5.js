
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = Symbol.match;
FuzzerInjectionPoint(4);
        v6 == v6;
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            return f8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v9 = [];
FuzzerInjectionPoint(9);
        const v12 = {

            valueOf() {
FuzzerInjectionPoint(11);
                const t0 = "dNd";
FuzzerInjectionPoint(12);
                t0[2699094064] -= v9;
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f1.e = f1;
FuzzerInjectionPoint(17);
    f1();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();