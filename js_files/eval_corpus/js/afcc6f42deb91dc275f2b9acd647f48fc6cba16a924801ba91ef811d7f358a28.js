
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-5.0,-Infinity,-1000000000000.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v4 = { __proto__: v0 };
FuzzerInjectionPoint(5);
    const v7 = new Float64Array(1621);
FuzzerInjectionPoint(6);
    v7.set(v4);
FuzzerInjectionPoint(7);
    v7.sort();
FuzzerInjectionPoint(8);
    return Float64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v0.findLastIndex(f2);
FuzzerInjectionPoint(11);