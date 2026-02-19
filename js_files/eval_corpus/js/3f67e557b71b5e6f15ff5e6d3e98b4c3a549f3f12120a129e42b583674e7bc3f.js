
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array([-9007199254740992,65535,-1,-65536,-1392436019]);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return Uint8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v7 = new Int8Array(3036);
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f3, Symbol.species, { writable: true, configurable: true, value: f4 });
FuzzerInjectionPoint(10);
v2.constructor = f3;
FuzzerInjectionPoint(11);
v2.slice();
FuzzerInjectionPoint(12);