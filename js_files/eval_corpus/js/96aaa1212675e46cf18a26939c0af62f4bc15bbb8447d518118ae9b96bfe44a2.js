
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v8 = this.console;
FuzzerInjectionPoint(3);
    v8.trace(v8, this, a5, v8, a4);
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(Int32Array);
FuzzerInjectionPoint(7);
f3(Set, BigInt64Array);
FuzzerInjectionPoint(8);