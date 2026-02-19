
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        Math.abs(f1);
FuzzerInjectionPoint(4);
        return Math;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        const v8 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(8);
        const v9 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(9);
        function f10() {
FuzzerInjectionPoint(10);
            const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(12);
                v12++;
FuzzerInjectionPoint(13);
                const v14 = v11[v12];
FuzzerInjectionPoint(14);
                const v15 = v14 * v14;
FuzzerInjectionPoint(15);
                const v16 = %WasmArray();
FuzzerInjectionPoint(16);
                delete v8[v9];
FuzzerInjectionPoint(17);
                Error = v16;
FuzzerInjectionPoint(18);
                v15 + v15;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return f0;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        f10();
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);