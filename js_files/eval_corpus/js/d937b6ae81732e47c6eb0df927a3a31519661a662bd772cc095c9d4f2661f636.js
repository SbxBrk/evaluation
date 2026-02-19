
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.20989377580963597,1000000000000.0,-5.0,3.0,1.7976931348623157e+308,5.676828867363623e+307];
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        a4--;
FuzzerInjectionPoint(5);
        Object.defineProperty(v0, "e", { enumerable: true, value: a4 });
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = new C2(6.311335606600899);
FuzzerInjectionPoint(9);
const v8 = v7.constructor;
FuzzerInjectionPoint(10);
try { new v8(); } catch (e) {}