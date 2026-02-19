
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a\bc/udy.hasIndices;
FuzzerInjectionPoint(2);
const t1 = Array(17601);
FuzzerInjectionPoint(3);
t1[13546] = v1;
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Promise(f5);
FuzzerInjectionPoint(8);
new Int8Array(1347059901);
FuzzerInjectionPoint(9);
Array(30321);
FuzzerInjectionPoint(10);