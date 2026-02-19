
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 65536 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(257, v2);
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    const v8 = new Float64Array(v4);
FuzzerInjectionPoint(5);
    const v10 = new Uint16Array(v4);
FuzzerInjectionPoint(6);
    v10.set(v8);
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v4, Symbol.toPrimitive, { value: f5 });
FuzzerInjectionPoint(10);
try { v4.grow(v4); } catch (e) {}
FuzzerInjectionPoint(11);