
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
Object.defineProperty(C2, 16, { configurable: true, enumerable: true, value: Int32Array });
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a4[13] = Int32Array;
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f3(C2);
FuzzerInjectionPoint(10);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(12);
        this.e(v1);
FuzzerInjectionPoint(13);
        f3(this);
FuzzerInjectionPoint(14);
    }

    e = f3;

}
FuzzerInjectionPoint(17);
new C7(v6, v6);