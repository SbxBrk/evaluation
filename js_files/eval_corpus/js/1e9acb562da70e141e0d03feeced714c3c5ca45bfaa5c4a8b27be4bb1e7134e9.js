
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3,-4294967295,59883,3,-1926439436,24061];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    v0.filter(f2, C1);
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C1.valueOf = f2;
FuzzerInjectionPoint(9);
const v6 = new BigInt64Array(128);
FuzzerInjectionPoint(10);
const v7 = v6[7];
FuzzerInjectionPoint(11);
function f8(a9, a10) {
FuzzerInjectionPoint(12);
    return v7.toString(a9);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f8(C1); } catch (e) {}