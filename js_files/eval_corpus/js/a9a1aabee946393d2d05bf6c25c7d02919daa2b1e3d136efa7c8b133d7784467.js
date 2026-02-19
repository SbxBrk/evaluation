
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        WeakSet.add(f2);
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        e5.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return BigInt64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
const v10 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(11);
const v12 = new DataView(v10);
FuzzerInjectionPoint(12);
try { v12.setBigUint64(-1e-15, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(13);