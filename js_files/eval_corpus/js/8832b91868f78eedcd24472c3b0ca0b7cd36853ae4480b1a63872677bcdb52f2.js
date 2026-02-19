
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { [1073741824]: 1073741824, 10000: "1000" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    return { 65536: a6, ...a6, 2: f0 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(f5(v4));
FuzzerInjectionPoint(9);