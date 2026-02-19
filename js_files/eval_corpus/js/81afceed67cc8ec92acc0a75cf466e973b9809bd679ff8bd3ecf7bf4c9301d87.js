
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            try { ("fY").italics(); } catch (e) {}
FuzzerInjectionPoint(5);
            const v8 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(6);
            function f9(a10, a11) {
FuzzerInjectionPoint(7);
                const v13 = new BigUint64Array();
FuzzerInjectionPoint(8);
                for (const v14 in v13) {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                v8[a10];
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f9();
FuzzerInjectionPoint(13);
            f9();
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f5();
FuzzerInjectionPoint(16);
        f5();
FuzzerInjectionPoint(17);
        f5();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = f3();
FuzzerInjectionPoint(22);
t20();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);