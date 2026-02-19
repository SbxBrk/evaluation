
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4) {
FuzzerInjectionPoint(3);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C0();
FuzzerInjectionPoint(7);
const v11 = new C0();
FuzzerInjectionPoint(8);
const v15 = ([2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]).toLocaleString().substr(v11);
FuzzerInjectionPoint(9);
v15.f = v15;