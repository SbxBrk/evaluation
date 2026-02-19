
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3822);
FuzzerInjectionPoint(2);
Int32Array.from(v2);
FuzzerInjectionPoint(3);
const v6 = new Int32Array(3);
FuzzerInjectionPoint(4);
new Uint8ClampedArray(v6);
FuzzerInjectionPoint(5);
const v11 = new WeakMap();
FuzzerInjectionPoint(6);
function f14() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
[];
FuzzerInjectionPoint(9);
const v16 = `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(10);
v16.localeCompare(v16);
FuzzerInjectionPoint(11);
const v23 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(12);
v23.then(v11, Uint8ClampedArray);
FuzzerInjectionPoint(13);
const v25 = v23.finally(13);
FuzzerInjectionPoint(14);
try { v25.constructor(13); } catch (e) {}
FuzzerInjectionPoint(15);