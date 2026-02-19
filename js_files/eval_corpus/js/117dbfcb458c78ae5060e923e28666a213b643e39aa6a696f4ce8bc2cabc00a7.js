
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
            const v8 = new BigUint64Array();
FuzzerInjectionPoint(6);
            for (const v9 in v8) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            v3[a5];
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f4();
FuzzerInjectionPoint(11);
        f4("fY");
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f1();
FuzzerInjectionPoint(14);
    f1();
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);