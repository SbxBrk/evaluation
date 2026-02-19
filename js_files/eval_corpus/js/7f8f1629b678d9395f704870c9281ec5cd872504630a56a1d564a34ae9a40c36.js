
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(2480);
FuzzerInjectionPoint(2);
const v3 = v2.join();
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        return this.console.trace();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8();
FuzzerInjectionPoint(8);
    return Uint32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Int8Array[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(11);
const v20 = constructor().load;
FuzzerInjectionPoint(12);
try { v20(Int8Array, Int16Array, v3); } catch (e) {}
FuzzerInjectionPoint(13);