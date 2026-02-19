
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 50; v3++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C0();
FuzzerInjectionPoint(8);
const v7 = Array(3319);
FuzzerInjectionPoint(9);
const v10 = new Proxy(v7, {});
FuzzerInjectionPoint(10);
v10.concat();