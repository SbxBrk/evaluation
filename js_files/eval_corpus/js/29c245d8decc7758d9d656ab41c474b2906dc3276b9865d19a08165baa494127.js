
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            v6++;
FuzzerInjectionPoint(8);
            const v8 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(9);
            v8.pop();
FuzzerInjectionPoint(10);
            function f10() {
FuzzerInjectionPoint(11);
                return v8[1];
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f10.bind();
FuzzerInjectionPoint(14);
            [-287012.05651027604,-Infinity,-2.2250738585072014e-308,1e-15,-3.0,1.0,1000.0,1000000.0,108.09925790466173];
FuzzerInjectionPoint(15);
            ~f0;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return a3;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    f5();
FuzzerInjectionPoint(22);
    return f1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1(f1(), f0, f1);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(26);
f1(f1, f0, f0);
FuzzerInjectionPoint(27);