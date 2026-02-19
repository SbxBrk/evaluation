
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 9007199254740991;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(BigInt64Array, "valueOf", { configurable: true, value: f2 });
FuzzerInjectionPoint(5);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(6);
class C4 extends BigInt64Array {

}
FuzzerInjectionPoint(8);
const v6 = this.Atomics;
FuzzerInjectionPoint(9);
try { v6.notify(v3, C4); } catch (e) {}