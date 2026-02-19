
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3949);
FuzzerInjectionPoint(2);
const v3 = v2[2300];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v10 = new Array();
FuzzerInjectionPoint(5);
    for (const v11 in v10) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = { ...v10 };
FuzzerInjectionPoint(8);
    v10[103] = v3;
FuzzerInjectionPoint(9);
    return 103;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(3949, v2, v3);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);