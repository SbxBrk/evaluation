
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.atan2(a2, -4);
FuzzerInjectionPoint(3);
    Date();
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        return a9;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8(f1, v5);
FuzzerInjectionPoint(8);
    return Math;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(11);
    ([4.1234386947559976e+307,-Infinity,0.4477731001280083,442.2978387309847,-1000000000000.0,4.0,-Infinity]).reduceRight(f1);
FuzzerInjectionPoint(12);
    return a16;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v19 = f13();
FuzzerInjectionPoint(15);
f13(f13, v19, v19);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(17);
f13();
FuzzerInjectionPoint(18);