
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-2092158254];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            v6++;
FuzzerInjectionPoint(6);
            const v8 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(7);
            v8.pop();
FuzzerInjectionPoint(8);
            function f10() {
FuzzerInjectionPoint(9);
                v8[1];
FuzzerInjectionPoint(10);
                return a3;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            [-287012.05651027604,-Infinity,-2.2250738585072014e-308,1e-15,-3.0,1.0,1000.0,1000000.0,108.09925790466173];
FuzzerInjectionPoint(13);
            ~v4;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return a3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f5();
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
    return f5();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0(f0, f0, f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);