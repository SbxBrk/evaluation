
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v12 = {

        ..."dxEGB",

        set f(a3) {
FuzzerInjectionPoint(5);
            f0();
FuzzerInjectionPoint(6);
            %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
            f0();
FuzzerInjectionPoint(8);
            const v11 = {

                p(a7, a8) {
FuzzerInjectionPoint(10);
                    eval();
FuzzerInjectionPoint(11);
                    return this;
FuzzerInjectionPoint(12);
                },

            };
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v12[1];
FuzzerInjectionPoint(17);
    [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(18);
    function f15(a16) {
FuzzerInjectionPoint(19);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(20);
            const t19 = 13;
FuzzerInjectionPoint(21);
            t19.b = (4.0 / (4096 & a19)) << a19;
FuzzerInjectionPoint(22);
            return 13;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f18();
FuzzerInjectionPoint(25);
        f18();
FuzzerInjectionPoint(26);
        return f18();
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f15("dxEGB");
FuzzerInjectionPoint(29);
    return v12;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v31 = f0();
FuzzerInjectionPoint(32);
v31.f = v31;