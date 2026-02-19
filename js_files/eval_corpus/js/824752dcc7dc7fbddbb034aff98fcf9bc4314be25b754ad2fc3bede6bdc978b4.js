
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(5);
    v2.setMonth(-26101);
FuzzerInjectionPoint(6);
}