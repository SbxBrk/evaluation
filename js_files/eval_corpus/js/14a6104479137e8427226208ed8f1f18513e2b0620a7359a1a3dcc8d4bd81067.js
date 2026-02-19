
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            const v8 = BigInt(v7);
FuzzerInjectionPoint(6);
            v7++;
FuzzerInjectionPoint(7);
            function f10() {
FuzzerInjectionPoint(8);
                return f10;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            BigInt.asIntN(0, v8);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v12 = f5();
FuzzerInjectionPoint(15);
    v12();
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
    v12();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F1();
FuzzerInjectionPoint(20);