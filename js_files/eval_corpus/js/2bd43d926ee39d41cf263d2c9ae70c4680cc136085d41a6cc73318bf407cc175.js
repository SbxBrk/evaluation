
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigInt64Array.toString = f2;
FuzzerInjectionPoint(5);
const v5 = ([2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]).toLocaleString().split(BigInt64Array);
FuzzerInjectionPoint(6);
v5[7] = v5;
FuzzerInjectionPoint(7);
v5.toSorted();
FuzzerInjectionPoint(8);