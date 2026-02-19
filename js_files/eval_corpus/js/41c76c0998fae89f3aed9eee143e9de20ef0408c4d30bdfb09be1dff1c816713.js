
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array(3916);
FuzzerInjectionPoint(3);
    const v6 = v5[2300];
FuzzerInjectionPoint(4);
    const v9 = new Array();
FuzzerInjectionPoint(5);
    for (const v10 in v9) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v9[103] = v6;
FuzzerInjectionPoint(8);
    return Float64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f1();
FuzzerInjectionPoint(11);
f1(v11, f1(v11, f1));
FuzzerInjectionPoint(12);