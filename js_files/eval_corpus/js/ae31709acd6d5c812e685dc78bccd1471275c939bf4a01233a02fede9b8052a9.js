
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.600881277732959e+308,3.375995706596008e+307];
FuzzerInjectionPoint(2);
[1.0,-1.7976931348623157e+308,1000.0,-1.0,0.7802068563554437,0.49219018762505107];
FuzzerInjectionPoint(3);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(5);
        const v6 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v6(v0, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    }

    [v0] = v0;

}
FuzzerInjectionPoint(10);
new C2();