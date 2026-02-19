
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f11() {
FuzzerInjectionPoint(2);
    async function f15(a16, a17, a18) {
FuzzerInjectionPoint(3);
        await Set;
FuzzerInjectionPoint(4);
        return -1000.0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f15();
FuzzerInjectionPoint(7);
    return 0.4247222540836004;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Uint8ClampedArray[Symbol.iterator] = f11;
FuzzerInjectionPoint(10);
try { new BigInt64Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(11);
gc({});
FuzzerInjectionPoint(12);