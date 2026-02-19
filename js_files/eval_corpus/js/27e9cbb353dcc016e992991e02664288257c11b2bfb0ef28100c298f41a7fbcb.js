
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f6(a7) {
FuzzerInjectionPoint(8);
        f4 != v3;
FuzzerInjectionPoint(9);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
            const v10 = v9 | v9;
FuzzerInjectionPoint(11);
            const v11 = %WasmArray();
FuzzerInjectionPoint(12);
            v10 + v10;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return v2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f6();
FuzzerInjectionPoint(17);
    return v2 != a1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);