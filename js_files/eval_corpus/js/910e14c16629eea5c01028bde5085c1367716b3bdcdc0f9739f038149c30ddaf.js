
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v9 = [268435456,257n];
FuzzerInjectionPoint(3);
    return Reflect.apply(BigInt.asIntN, undefined, v9);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C12 extends f3 {

}
FuzzerInjectionPoint(7);
new C12();