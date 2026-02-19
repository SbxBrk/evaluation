
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v15 = {

        set e(a5) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    v15.e;
FuzzerInjectionPoint(7);
    return v15;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
-5.85342770883933e+307 >>> -5.85342770883933e+307;
FuzzerInjectionPoint(12);
BigInt64Array.g = BigInt64Array;