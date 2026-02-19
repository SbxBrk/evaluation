
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(5);
f0[3598066569] = v1;
FuzzerInjectionPoint(6);
v1.__proto__ = f0;
FuzzerInjectionPoint(7);
for (const v2 in v1) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);