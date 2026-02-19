
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    try { v7.forEach(a5); } catch (e) {}
FuzzerInjectionPoint(4);
    return v7.push(Uint16Array, Uint16Array, undefined, undefined, Int8Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(undefined, f3);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);