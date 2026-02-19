
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /zg/mdv;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    a3.exec = 65537;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f2, Symbol.species, { writable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(7);
Uint8Array.constructor = f2;
FuzzerInjectionPoint(8);
const v9 = v1[Symbol.split];
FuzzerInjectionPoint(9);
try { v9.call(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);