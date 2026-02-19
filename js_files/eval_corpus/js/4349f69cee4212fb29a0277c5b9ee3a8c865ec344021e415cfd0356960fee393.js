
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = this.Float16Array;
FuzzerInjectionPoint(5);
const v6 = new Float32Array(11);
FuzzerInjectionPoint(6);
v6.valueOf = f1;
FuzzerInjectionPoint(7);
v6[5] = v6;
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: v5 });
FuzzerInjectionPoint(12);
v6.constructor = f8;
FuzzerInjectionPoint(13);
v6.slice();
FuzzerInjectionPoint(14);