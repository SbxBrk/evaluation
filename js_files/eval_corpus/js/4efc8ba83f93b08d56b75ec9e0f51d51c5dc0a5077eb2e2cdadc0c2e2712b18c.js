
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456];
FuzzerInjectionPoint(2);
const v1 = [60625,536870887,36963,-4096,255,10,-4096];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v5 = new Float64Array(5);
FuzzerInjectionPoint(5);
    v5[0] = v5;
FuzzerInjectionPoint(6);
    v5["toSorted"]();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(9);
class C10 {

    constructor(a12) {
FuzzerInjectionPoint(11);
        a12.splice(v1);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C10(v0);