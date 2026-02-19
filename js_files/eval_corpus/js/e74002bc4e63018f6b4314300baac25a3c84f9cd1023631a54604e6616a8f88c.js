
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v2 = f1.arguments;
FuzzerInjectionPoint(6);
const v5 = new Proxy(v0, { set: v2 });
FuzzerInjectionPoint(7);
v5.d = v5;
FuzzerInjectionPoint(8);