
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(8);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 8;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3[Symbol.species] = f4;
FuzzerInjectionPoint(9);
Object.defineProperty(v2, "constructor", { value: f3 });
FuzzerInjectionPoint(10);
v2.slice();
FuzzerInjectionPoint(11);