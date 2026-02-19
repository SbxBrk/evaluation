
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        sticky.add();
FuzzerInjectionPoint(4);
    } catch(e4) {
FuzzerInjectionPoint(5);
        e4.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return BigInt64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(10);
BigInt64Array[v7] = f1;
FuzzerInjectionPoint(11);
const v9 = new ArrayBuffer(ArrayBuffer, v7);
FuzzerInjectionPoint(12);
const v11 = new DataView(v9);
FuzzerInjectionPoint(13);
try { v11.getUint32(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(14);