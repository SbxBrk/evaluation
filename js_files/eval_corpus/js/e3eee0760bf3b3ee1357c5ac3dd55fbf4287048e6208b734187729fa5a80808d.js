
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v3 = [-0.812183441143933,985315.9155150589,2.0,-0.004237010880142833,Infinity,-1000000000000.0,-3.0];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    v3[a5] >>= a6;
FuzzerInjectionPoint(5);
    const v8 = v1.join(a5);
FuzzerInjectionPoint(6);
    v8 in v3;
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4(1340);
FuzzerInjectionPoint(11);