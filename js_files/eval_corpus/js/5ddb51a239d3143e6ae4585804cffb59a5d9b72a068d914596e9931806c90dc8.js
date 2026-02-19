
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Uint16Array(a2, a2, a1);
FuzzerInjectionPoint(3);
    v5["indexOf"](...[73556076]);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0(v9, v9, v9));
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);