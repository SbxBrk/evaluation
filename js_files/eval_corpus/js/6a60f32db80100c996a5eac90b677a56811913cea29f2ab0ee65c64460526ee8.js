
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    async function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const t4 = f3.constructor;
FuzzerInjectionPoint(6);
    return t4(Set);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Uint8ClampedArray[Symbol.iterator] = f1;
FuzzerInjectionPoint(9);
try { new BigInt64Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(10);