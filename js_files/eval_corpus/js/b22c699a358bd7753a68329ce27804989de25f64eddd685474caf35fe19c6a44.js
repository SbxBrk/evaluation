
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const t5 = ([-0.812183441143933,985315.9155150589,2.0,-0.004237010880142833,Infinity,-1000000000000.0,-3.0]).slice(C1, C1);
FuzzerInjectionPoint(7);
t5[3724] >>>= 4;