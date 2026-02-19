
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(3);
    v2.fY = v2;
FuzzerInjectionPoint(4);
    function f3(a4, a5) {
FuzzerInjectionPoint(5);
        const v6 = v2[a4];
FuzzerInjectionPoint(6);
        v6[5] = v6;
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3("fY");
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);