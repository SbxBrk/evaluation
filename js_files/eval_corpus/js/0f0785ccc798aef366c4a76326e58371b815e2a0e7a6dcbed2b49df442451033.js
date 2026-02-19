
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new BigInt64Array(Uint8ClampedArray, 13, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(2);
new BigInt64Array(9);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return Uint8ClampedArray;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
[[f7,13]];
FuzzerInjectionPoint(7);
const v10 = f7();
FuzzerInjectionPoint(8);
v10.BYTES_PER_ELEMENT = v10;
FuzzerInjectionPoint(9);
const v17 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(10);
v17.execution;
FuzzerInjectionPoint(11);
const v19 = gc(v17);
FuzzerInjectionPoint(12);
try { v19.finally(13); } catch (e) {}
FuzzerInjectionPoint(13);
const v23 = constructor().load;
FuzzerInjectionPoint(14);
v23.e = v23;
FuzzerInjectionPoint(15);
const v24 = new v23();
FuzzerInjectionPoint(16);
v24.constructor();
FuzzerInjectionPoint(17);