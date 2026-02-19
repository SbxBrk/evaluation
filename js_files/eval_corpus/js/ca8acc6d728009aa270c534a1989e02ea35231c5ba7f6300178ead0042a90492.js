
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v4 = new Proxy(f1, { get: v0 });
FuzzerInjectionPoint(5);
        new v4();
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);