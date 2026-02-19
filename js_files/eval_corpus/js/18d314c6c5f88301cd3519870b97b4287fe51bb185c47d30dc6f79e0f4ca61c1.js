
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            const v6 = v5++;
FuzzerInjectionPoint(5);
            const v9 = new Float64Array();
FuzzerInjectionPoint(6);
            v9[3] = 10;
FuzzerInjectionPoint(7);
            v6 & v6;
FuzzerInjectionPoint(8);
            function f11(a12, a13) {
FuzzerInjectionPoint(9);
                return a12;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f4();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);