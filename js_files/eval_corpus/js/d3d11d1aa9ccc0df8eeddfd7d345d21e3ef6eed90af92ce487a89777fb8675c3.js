
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1073741824,16,2,16,-9223372036854775807,1659095577,16659,16,5,-9];
FuzzerInjectionPoint(2);
const v1 = [257,164416595,4,128];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    v1[524] = v0;
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
new C6();
FuzzerInjectionPoint(17);
new C6();