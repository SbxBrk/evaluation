
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-5.0,-Infinity,-1000000000000.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    const v3 = { __proto__: v0 };
FuzzerInjectionPoint(4);
    const v6 = new Float64Array(1621);
FuzzerInjectionPoint(5);
    v6.set(v3);
FuzzerInjectionPoint(6);
    v6.sort();
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v0.findLastIndex(f1);
FuzzerInjectionPoint(10);