
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v5 = { maxByteLength: 3062 };
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(1000, v5);
FuzzerInjectionPoint(4);
    new Uint32Array(v7, 1441347439);
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Uint32Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
try { ("Ft").codePointAt(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(9);