
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        arguments.constructor.seal(arguments);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f0.prototype;
FuzzerInjectionPoint(8);
v5.constructor(v5);
FuzzerInjectionPoint(9);
for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);