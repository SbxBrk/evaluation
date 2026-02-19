
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
Object.defineProperty(Uint8Array, "toString", { enumerable: true, value: f1 });
FuzzerInjectionPoint(4);
JSON.toJSON = /abc?/musg;
FuzzerInjectionPoint(5);
const v4 = JSON.stringify(JSON);
FuzzerInjectionPoint(6);
const t5 = Uint8Array.constructor;
FuzzerInjectionPoint(7);
const v6 = t5(v4, Uint8Array);
FuzzerInjectionPoint(8);
try { v6(f1); } catch (e) {}
FuzzerInjectionPoint(9);