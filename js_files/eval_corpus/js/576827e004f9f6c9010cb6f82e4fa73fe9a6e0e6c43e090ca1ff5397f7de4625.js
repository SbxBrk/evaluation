
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.7944614681133935;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.toString(a3);
FuzzerInjectionPoint(5);
    v5.substring(v5);
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        this.e(v0);
FuzzerInjectionPoint(11);
    }

    e = f2;

}
FuzzerInjectionPoint(14);
new C7(f2, v1);