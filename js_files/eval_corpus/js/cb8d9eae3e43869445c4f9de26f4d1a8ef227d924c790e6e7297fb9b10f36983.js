
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]);
FuzzerInjectionPoint(2);
64 + 64;
FuzzerInjectionPoint(3);
try { new Uint8ClampedArray("bigint", "Qa", 64); } catch (e) {}
FuzzerInjectionPoint(4);
const v10 = new Uint8ClampedArray(64);
FuzzerInjectionPoint(5);
try { new BigInt64Array(Uint8ClampedArray, v10, "Qa"); } catch (e) {}
FuzzerInjectionPoint(6);
new BigInt64Array(1267);
FuzzerInjectionPoint(7);
2073 - 2073;
FuzzerInjectionPoint(8);
new BigInt64Array(2073);
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8Array, 1, { writable: true, configurable: true, value: Uint8Array });
FuzzerInjectionPoint(10);
Object.defineProperty(Uint8Array, 1, { writable: true, enumerable: true, value: Uint8Array });
FuzzerInjectionPoint(11);