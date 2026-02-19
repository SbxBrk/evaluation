
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
Uint16Array[1] = v0;
FuzzerInjectionPoint(10);
const v13 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(11);
const v14 = new Uint8ClampedArray(v13);
FuzzerInjectionPoint(12);
try { v14.set(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(13);