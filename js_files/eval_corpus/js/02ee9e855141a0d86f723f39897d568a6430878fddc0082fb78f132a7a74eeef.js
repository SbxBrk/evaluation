
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        WeakSet.add(BigInt64Array);
FuzzerInjectionPoint(4);
    } catch(e4) {
FuzzerInjectionPoint(5);
        e4.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return WeakSet;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(10);
const v9 = new ArrayBuffer(f1);
FuzzerInjectionPoint(11);
const v11 = new DataView(v9);
FuzzerInjectionPoint(12);
try { v11.getBigInt64(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(13);