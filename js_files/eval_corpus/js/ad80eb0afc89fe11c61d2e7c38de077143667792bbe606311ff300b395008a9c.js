
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array, Int8Array, Int8Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return "1073741825" + "1073741825";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol.toPrimitive, { writable: true, configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(6);
v1[v1] = v1;
FuzzerInjectionPoint(7);