
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = new Date(a1);
FuzzerInjectionPoint(3);
    return v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f0 });
FuzzerInjectionPoint(6);
const v5 = /zg/mdv;
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6[Symbol.species] = f6;
FuzzerInjectionPoint(11);
Uint8Array.constructor = f6;
FuzzerInjectionPoint(12);
v5[Symbol.split].call(Uint8Array);
FuzzerInjectionPoint(13);