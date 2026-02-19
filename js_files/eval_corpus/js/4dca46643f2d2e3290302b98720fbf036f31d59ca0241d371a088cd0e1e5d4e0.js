
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.6939092635595595e+308,1.042255645177778e+308,1.7976931348623157e+308,-1000000000000.0,1000.0,2.2250738585072014e-308,-342780.0515088935];
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
const v3 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(4);
v3[2] = v3;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5[16];
FuzzerInjectionPoint(7);
    a5[16] = a5;
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        this.e(v0);
FuzzerInjectionPoint(13);
        this.e(v3);
FuzzerInjectionPoint(14);
        this.e(a10);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
    }

    e = f4;

}
FuzzerInjectionPoint(19);
new C8(v2);
FuzzerInjectionPoint(20);
const v16 = new C8(v2);
FuzzerInjectionPoint(21);
v16.e("boolean");