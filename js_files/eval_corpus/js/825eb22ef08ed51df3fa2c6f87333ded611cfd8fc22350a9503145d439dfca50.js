
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(16);
FuzzerInjectionPoint(2);
class C3 extends BigInt64Array {

}
FuzzerInjectionPoint(4);
const v5 = this.Atomics;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return -6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(9);
v5.notify(v2, C3, v5);