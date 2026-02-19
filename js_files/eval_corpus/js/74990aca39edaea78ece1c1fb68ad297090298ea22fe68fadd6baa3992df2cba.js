
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F2(a4, a5) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return F2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f0 });
FuzzerInjectionPoint(8);
const v7 = /zg/mdv;
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    return a9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8[Symbol.species] = f8;
FuzzerInjectionPoint(13);
Uint8Array.constructor = f8;
FuzzerInjectionPoint(14);
v7[Symbol.split].call(Uint8Array);
FuzzerInjectionPoint(15);