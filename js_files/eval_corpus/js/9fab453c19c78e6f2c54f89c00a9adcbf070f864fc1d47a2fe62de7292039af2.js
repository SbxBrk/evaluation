
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        WeakSet.add();
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        e5.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Uint8ClampedArray;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
const v10 = new ArrayBuffer(Uint8ClampedArray, ArrayBuffer);
FuzzerInjectionPoint(11);
const v12 = new DataView(v10);
FuzzerInjectionPoint(12);
try { v12.setUint8(Uint8ClampedArray, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(13);