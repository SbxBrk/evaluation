
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = %WasmStruct();
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Float32Array, Symbol.toPrimitive, { configurable: true, value: f1 });
FuzzerInjectionPoint(6);
const v6 = [Int8Array,Float32Array];
FuzzerInjectionPoint(7);
const v11 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(8);
const v12 = new Int8Array(v11);
FuzzerInjectionPoint(9);
try { v12.set(v6); } catch (e) {}
FuzzerInjectionPoint(10);