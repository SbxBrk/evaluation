
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v2 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(6);
Object.defineProperty(v2, Symbol, { writable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(7);
function f4(a5, a6) {
FuzzerInjectionPoint(8);
    a5.indexOf();
FuzzerInjectionPoint(9);
    a5[16] = a5;
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(14);
        a10[5] = a10;
FuzzerInjectionPoint(15);
        this.e(v2);
FuzzerInjectionPoint(16);
        this.e(a10);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
    }

    e = f4;

}
FuzzerInjectionPoint(21);
new C8(v0);
FuzzerInjectionPoint(22);
for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(23);
    new C8([4096,13,1024,129,1199911847,10,-11,9]);
FuzzerInjectionPoint(24);
}