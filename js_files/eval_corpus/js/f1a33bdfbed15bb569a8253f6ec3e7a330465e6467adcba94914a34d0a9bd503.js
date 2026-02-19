
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
            let v8 = ~a7;
FuzzerInjectionPoint(5);
            v8--;
FuzzerInjectionPoint(6);
            const v11 = Math.min(1542698282, v8);
FuzzerInjectionPoint(7);
            function f12() {
FuzzerInjectionPoint(8);
                return a7;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f12.caller = f12;
FuzzerInjectionPoint(11);
            v11 >>> v11;
FuzzerInjectionPoint(12);
            return v8;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f4(1542698282, BigUint64Array, 1542698282);
FuzzerInjectionPoint(15);
        return BigUint64Array;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f1();
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);