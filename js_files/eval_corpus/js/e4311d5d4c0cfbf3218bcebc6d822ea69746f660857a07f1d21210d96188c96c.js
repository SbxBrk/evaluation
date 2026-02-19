
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [1.0,748.7144512302102,1.3462528078613525e+308,-1.0,1000.0,-0.0,1e-15,243645.67536613066];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v6 = v4[5];
FuzzerInjectionPoint(5);
        const v9 = Array();
FuzzerInjectionPoint(6);
        v9[103] = -0.0;
FuzzerInjectionPoint(7);
        v9.includes(v6);
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f5();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
f0(v13, v13, v13);
FuzzerInjectionPoint(14);