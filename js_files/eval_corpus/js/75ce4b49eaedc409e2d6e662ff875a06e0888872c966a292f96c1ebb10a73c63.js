
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
const v4 = new C2();
FuzzerInjectionPoint(6);
const v5 = new C2();
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    a8 ?? a8;
FuzzerInjectionPoint(9);
    a7[16] = a7;
FuzzerInjectionPoint(10);
    const v12 = {

        a: a8,

        f: a7,

        set e(a11) {
FuzzerInjectionPoint(14);
        },

        h: 4.0,

        [a7]: v4,

    };
FuzzerInjectionPoint(18);
    v12.f = v12;
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}

f6(v3);
FuzzerInjectionPoint(22);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(24);
        this.e(v0);
FuzzerInjectionPoint(25);
        try { this.e(a16); } catch (e) {}
FuzzerInjectionPoint(26);
        f6(this);
FuzzerInjectionPoint(27);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(28);
        f6(this);
FuzzerInjectionPoint(29);
    }

    e = f6;

}
FuzzerInjectionPoint(32);
new C14(v5);

new C14();