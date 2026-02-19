
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C1, "p11", { enumerable: true, value: 268435439n });
FuzzerInjectionPoint(4);
for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(5);
    C1["p" + v2] = v2;
FuzzerInjectionPoint(6);
}