
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            let v9 = ~a8;
FuzzerInjectionPoint(5);
            v9--;
FuzzerInjectionPoint(6);
            function f12() {
FuzzerInjectionPoint(7);
                function F13(a15, a16, a17, a18) {
FuzzerInjectionPoint(8);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                F13(1611382638n, v9);
FuzzerInjectionPoint(11);
                return f2;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            Math[Symbol.toPrimitive] = f12;
FuzzerInjectionPoint(14);
            Math.min(1542698282, v9) >>> f2;
FuzzerInjectionPoint(15);
            return f2;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f5(1542698282, BigUint64Array, 1542698282);
FuzzerInjectionPoint(18);
        return f2;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f2();
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
    return f1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const t23 = f1();
FuzzerInjectionPoint(25);
t23();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);