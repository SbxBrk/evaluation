
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v4 = [536870912,4];
FuzzerInjectionPoint(5);
        try { v4.reduce(v2); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
                0 ?? 0;
FuzzerInjectionPoint(8);
                return [0, -536870912];
FuzzerInjectionPoint(9);
            })();

            (() => {
FuzzerInjectionPoint(11);
                function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
                    Array().findIndex(f11);
FuzzerInjectionPoint(13);
                    return f11;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                f11();
FuzzerInjectionPoint(16);
                return i9;
FuzzerInjectionPoint(17);
            })();

            ) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return v2;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f3();
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();