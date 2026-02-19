
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(7);
v3[2] = v3;
FuzzerInjectionPoint(8);
Object.defineProperty(v3, Symbol, { writable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(9);
function f5(a6, a7) {
FuzzerInjectionPoint(10);
    a6[16];
FuzzerInjectionPoint(11);
    a6[16] = a6;
FuzzerInjectionPoint(12);
    return a6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(16);
        this.e(v3);
FuzzerInjectionPoint(17);
        this.e(a11);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
    }

    e = f5;

}
FuzzerInjectionPoint(22);
new C9(v1);
FuzzerInjectionPoint(23);
for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(24);
    const v17 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(25);
    function f18(a19) {
FuzzerInjectionPoint(26);
        return f2;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    v17[Symbol] = f18;
FuzzerInjectionPoint(29);
    new C9(v17);
FuzzerInjectionPoint(30);
}