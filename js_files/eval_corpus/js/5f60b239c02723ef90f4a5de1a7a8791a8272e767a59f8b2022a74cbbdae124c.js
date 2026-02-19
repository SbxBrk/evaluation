
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try { ("fY").italics(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v3 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(4);
    v3.fY = v3;
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        const v8 = new BigUint64Array();
FuzzerInjectionPoint(7);
        for (const v9 in v8) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v3[a5];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    f4("fY");
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);