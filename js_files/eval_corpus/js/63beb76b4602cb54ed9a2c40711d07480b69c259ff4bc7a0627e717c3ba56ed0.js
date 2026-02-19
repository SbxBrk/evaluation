
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = %WasmStruct();
FuzzerInjectionPoint(3);
    v2 instanceof v2;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Uint32Array, "toISOString", { configurable: true, enumerable: true, get: f1, set: f4 });
FuzzerInjectionPoint(10);
const v7 = new Date();
FuzzerInjectionPoint(11);
const v8 = v7.toJSON;
FuzzerInjectionPoint(12);
const v9 = v8.bind(Uint32Array);
FuzzerInjectionPoint(13);
try { v9(v8); } catch (e) {}
FuzzerInjectionPoint(14);