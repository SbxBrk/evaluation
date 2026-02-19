
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0(f0);
FuzzerInjectionPoint(5);
class C4 extends f0 {

    constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        const v10 = v3.__proto__;
FuzzerInjectionPoint(9);
        Object.defineProperty(f0, v10, { configurable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(10);
        v10[a6] -= a6;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C4();
FuzzerInjectionPoint(14);
new C4();