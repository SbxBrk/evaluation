
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v3 = new Int8Array(v1);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return f4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = Symbol.species;
FuzzerInjectionPoint(7);
for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f4, v6, { enumerable: true, value: v1 });
FuzzerInjectionPoint(10);
v3.constructor = f4;
FuzzerInjectionPoint(11);
v3.slice(v1);
FuzzerInjectionPoint(12);