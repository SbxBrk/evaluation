
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = a4 + 7;
FuzzerInjectionPoint(4);
        a5.__proto__[v6];
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2(C2, "string");
FuzzerInjectionPoint(8);
new C2(7, C2);