
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740992,3,256,619368486,-2084380883,1073741824,8,646374869,-1];
FuzzerInjectionPoint(2);
const v1 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a4[16] = a4;
FuzzerInjectionPoint(7);
    return C2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(v0);
FuzzerInjectionPoint(10);
f3(C2);
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        t12(this);
FuzzerInjectionPoint(15);
        this.e(v1);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
        f3(this);
FuzzerInjectionPoint(18);
    }

    e = f3;

}
FuzzerInjectionPoint(21);
new C8(v1, v0);