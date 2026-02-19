
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol, { writable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    const v6 = a4.indexOf();
FuzzerInjectionPoint(8);
    a4[16] = a4;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(13);
        a9[5] = a9;
FuzzerInjectionPoint(14);
        this.e(v1);
FuzzerInjectionPoint(15);
        this.e(a9);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
    }

    e = f3;

}
FuzzerInjectionPoint(20);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(21);
    new C7([4096,13,1024,129,1199911847,10,-11,9]);
FuzzerInjectionPoint(22);
}