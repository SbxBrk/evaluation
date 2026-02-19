
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2.__proto__;
FuzzerInjectionPoint(3);
    return BigInt64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(BigInt64Array, "toString", { value: f1 });
FuzzerInjectionPoint(6);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(7);
class C6 extends BigInt64Array {

}
FuzzerInjectionPoint(9);
const v8 = this.Atomics;
FuzzerInjectionPoint(10);
try { v8.notify(v5, C6); } catch (e) {}