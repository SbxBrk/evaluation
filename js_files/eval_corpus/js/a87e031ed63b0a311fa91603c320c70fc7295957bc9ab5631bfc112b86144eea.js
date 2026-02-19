
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return gc;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2[Symbol.species] = gc;
FuzzerInjectionPoint(6);
Object.defineProperty(v1, "constructor", { enumerable: true, value: f2 });
FuzzerInjectionPoint(7);
v1.concat();
FuzzerInjectionPoint(8);