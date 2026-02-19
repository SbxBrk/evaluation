
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f3.c = f3;
FuzzerInjectionPoint(5);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        (1293).join();
FuzzerInjectionPoint(8);
    } catch(e7) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);