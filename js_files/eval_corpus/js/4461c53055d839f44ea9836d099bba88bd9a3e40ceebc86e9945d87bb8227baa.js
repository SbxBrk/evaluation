
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.get = f1;
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    a5.configurable = a5;
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = new Proxy(v0, { getOwnPropertyDescriptor: f4 });
FuzzerInjectionPoint(11);
v10.enumerable = v0;
FuzzerInjectionPoint(12);