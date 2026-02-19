
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-970.2915340387585,-0.7017798262560255,1000000.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v0, Symbol.isConcatSpreadable, { configurable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
v0[Symbol.isConcatSpreadable];
FuzzerInjectionPoint(10);