
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(16);
FuzzerInjectionPoint(2);
class C4 extends BigInt64Array {

}
FuzzerInjectionPoint(4);
const v6 = this.Atomics;
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    let v8 = -6;
FuzzerInjectionPoint(7);
    return v8 **= 1024;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v6[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(10);
v6.notify(v3, C4, v6);