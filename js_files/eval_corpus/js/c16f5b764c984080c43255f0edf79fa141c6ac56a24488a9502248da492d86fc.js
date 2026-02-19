
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.7976931348623157e+308];
FuzzerInjectionPoint(2);
new Float32Array(v1.flat(v1));
FuzzerInjectionPoint(3);
const v6 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7[Symbol.species] = gc;
FuzzerInjectionPoint(8);
Object.defineProperty(v6, "constructor", { enumerable: true, value: f7 });
FuzzerInjectionPoint(9);
v6.concat();
FuzzerInjectionPoint(10);