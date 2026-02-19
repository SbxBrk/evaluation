
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3,64,1595291424,268435456,-256,4,1024,-9007199254740991,-536870912];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        WeakSet.add(f2, f2, f2);
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
        e5.stack;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(11);
const v10 = new ArrayBuffer();
FuzzerInjectionPoint(12);
const v12 = new DataView(v10);
FuzzerInjectionPoint(13);
try { v12.setInt32(v0, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(14);