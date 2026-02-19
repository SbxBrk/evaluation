
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

    static c;

}
FuzzerInjectionPoint(4);
class C2 extends C1 {

}
FuzzerInjectionPoint(6);
for (const v3 in C2) {
FuzzerInjectionPoint(7);
    const v4 = v3.constructor;
FuzzerInjectionPoint(8);
    const v5 = new v4(C1, v4, C2);
FuzzerInjectionPoint(9);
    JSON.stringify(v5);
FuzzerInjectionPoint(10);
}