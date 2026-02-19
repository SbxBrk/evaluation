
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array(9);
FuzzerInjectionPoint(2);
4096 * 4096;
FuzzerInjectionPoint(3);
new Int16Array(v4);
FuzzerInjectionPoint(4);
Int16Array.name = Int16Array;
FuzzerInjectionPoint(5);
function f10(a11, a12) {
FuzzerInjectionPoint(6);
    a11.caller;
FuzzerInjectionPoint(7);
    Symbol.toPrimitive.description;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v19 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v19.find(f10);
FuzzerInjectionPoint(11);