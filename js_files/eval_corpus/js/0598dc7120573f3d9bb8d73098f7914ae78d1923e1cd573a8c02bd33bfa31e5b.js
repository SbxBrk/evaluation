
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 536870912 > -1422665183n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(BigInt64Array, "valueOf", { writable: true, value: f2 });
FuzzerInjectionPoint(5);
const v8 = new BigInt64Array(1408621842);
FuzzerInjectionPoint(6);
class C9 extends BigInt64Array {

}
FuzzerInjectionPoint(8);
v8.fill(C9);