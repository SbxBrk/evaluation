
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3.g = BigInt64Array;
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(BigInt64Array, "toString", { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(6);
Int16Array[2] = BigInt64Array;
FuzzerInjectionPoint(7);
try { new Int16Array(Int16Array); } catch (e) {}
FuzzerInjectionPoint(8);