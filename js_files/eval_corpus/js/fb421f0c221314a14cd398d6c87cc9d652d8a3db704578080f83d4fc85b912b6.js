
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Math.atan2(a1);
FuzzerInjectionPoint(3);
    Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(4);
    return Math;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
    ([4.1234386947559976e+307,-Infinity,0.4477731001280083,442.2978387309847,-1000000000000.0,4.0,-Infinity]).reduceRight(f0);
FuzzerInjectionPoint(8);
    return f9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v15 = f9(f0, f0, f9);
FuzzerInjectionPoint(11);
const v16 = f9(f9, v15, v15);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(13);
f9(v15, v16, f0);
FuzzerInjectionPoint(14);