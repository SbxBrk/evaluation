
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-2092158254];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
            v7++;
FuzzerInjectionPoint(7);
            const v9 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(8);
            function f10() {
FuzzerInjectionPoint(9);
                v9[1];
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            [-287012.05651027604,-Infinity,-2.2250738585072014e-308,1e-15,-3.0,1.0,1000.0,1000000.0,108.09925790466173];
FuzzerInjectionPoint(12);
            ~v4;
FuzzerInjectionPoint(13);
            const v14 = {};
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return a2;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f5();
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    return v4;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v18 = f0();
FuzzerInjectionPoint(23);
const v19 = f0(v18, f0, f0);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v19, v18, f0);
FuzzerInjectionPoint(26);