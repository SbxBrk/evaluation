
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
                delete v7[v8];
FuzzerInjectionPoint(9);
                return v10;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f9();
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f13() {
FuzzerInjectionPoint(16);
        function f14(a15) {
FuzzerInjectionPoint(17);
            return BigInt64Array;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f14.arguments;
FuzzerInjectionPoint(20);
        f5();
FuzzerInjectionPoint(21);
        f5();
FuzzerInjectionPoint(22);
        return BigInt64Array;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f13();
FuzzerInjectionPoint(25);
    try { BigInt64Array.padStart(); } catch (e) {}
FuzzerInjectionPoint(26);
    return f13;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f1(BigInt64Array, BigInt64Array, f1);
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);