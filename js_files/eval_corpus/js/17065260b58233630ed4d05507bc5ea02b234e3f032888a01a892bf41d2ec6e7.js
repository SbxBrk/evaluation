
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8,-27644];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = ("55855").repeat();
FuzzerInjectionPoint(4);
    v6.slice(v6);
FuzzerInjectionPoint(5);
    return [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
    const t7 = v1.reduceRight(f2);
FuzzerInjectionPoint(9);
    t7.valueOf = undefined;
FuzzerInjectionPoint(10);
    return undefined;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f9(undefined, undefined, f2);
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);