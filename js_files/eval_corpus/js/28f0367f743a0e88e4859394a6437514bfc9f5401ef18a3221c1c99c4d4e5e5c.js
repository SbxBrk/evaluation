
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
            v7.pop();
FuzzerInjectionPoint(6);
            const v9 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(7);
            function f10() {
FuzzerInjectionPoint(8);
                const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
                delete v7[v9];
FuzzerInjectionPoint(10);
                return v11;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f10();
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14() {
FuzzerInjectionPoint(16);
        function f15(a16) {
FuzzerInjectionPoint(17);
            return a3;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f15.arguments;
FuzzerInjectionPoint(20);
        const v18 = f5();
FuzzerInjectionPoint(21);
        f5();
FuzzerInjectionPoint(22);
        return v18;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f14();
FuzzerInjectionPoint(25);
    try { BigInt64Array.padStart(BigInt64Array, f1, BigInt64Array, f1, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(26);
    return a2;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f1(BigInt64Array, BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(29);
f1(BigInt64Array, BigInt64Array, f1);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);