
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return 2147483647;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigInt64Array.valueOf = f1;
FuzzerInjectionPoint(5);
const v4 = new BigInt64Array();
FuzzerInjectionPoint(6);
class C5 extends BigInt64Array {

}
FuzzerInjectionPoint(8);
const v7 = this.Atomics;
FuzzerInjectionPoint(9);
try { v7.notify(v4, C5); } catch (e) {}