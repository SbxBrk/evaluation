
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            const v7 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(5);
            const v8 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(6);
            function f9() {
FuzzerInjectionPoint(7);
                const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
                for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
                    delete v7[v8];
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                return v10;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f9();
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return a2;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f14() {
FuzzerInjectionPoint(18);
        function f15(a16) {
FuzzerInjectionPoint(19);
            return ([-256,9007199254740991,-44838,-4294967296,1073741825,7424]).slice(a4, a4);
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f5();
FuzzerInjectionPoint(22);
        f15();
FuzzerInjectionPoint(23);
        f5();
FuzzerInjectionPoint(24);
        return f5;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f14();
FuzzerInjectionPoint(27);
    let v23;
FuzzerInjectionPoint(28);
    try { v23 = BigInt64Array.padStart(); } catch (e) {}
FuzzerInjectionPoint(29);
    return v23;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v25 = f1(f1(), f1, f1);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(33);
f1(f1, v25, v25);
FuzzerInjectionPoint(34);