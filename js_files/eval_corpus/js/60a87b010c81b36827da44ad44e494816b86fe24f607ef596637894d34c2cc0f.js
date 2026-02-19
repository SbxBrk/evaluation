
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return -9223372036854775808;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
Symbol[Symbol.species] = Uint8Array;
FuzzerInjectionPoint(7);
const v9 = new Float32Array(11);
FuzzerInjectionPoint(8);
v9[10] = v2;
FuzzerInjectionPoint(9);
v9.constructor = Symbol;
FuzzerInjectionPoint(10);
v9.slice();
FuzzerInjectionPoint(11);