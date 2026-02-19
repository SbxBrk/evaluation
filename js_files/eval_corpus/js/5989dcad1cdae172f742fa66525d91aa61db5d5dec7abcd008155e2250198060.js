
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v4.register(C1, -256, Date);
FuzzerInjectionPoint(8);
function f11(a12, a13) {
FuzzerInjectionPoint(9);
    return v4.unregister(f5);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
BigInt64Array.valueOf = f11;
FuzzerInjectionPoint(12);
1 + BigInt64Array;