
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3.arguments = a3;
FuzzerInjectionPoint(4);
    try { a5(v1); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(6);
    v8.preventExtensions(a3);
FuzzerInjectionPoint(7);
    v8.seal(a3);
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2, f2, f2);
FuzzerInjectionPoint(11);