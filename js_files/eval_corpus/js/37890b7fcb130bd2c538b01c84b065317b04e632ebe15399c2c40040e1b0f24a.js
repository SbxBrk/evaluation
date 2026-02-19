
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
Object.defineProperty(v1, Symbol.toPrimitive, { writable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    a5[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(8);
    a5[16] = a5;
FuzzerInjectionPoint(9);
    return a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        a10[8] = a10;
FuzzerInjectionPoint(14);
        this.e(v1);
FuzzerInjectionPoint(15);
        this.e(a10);
FuzzerInjectionPoint(16);
        f4(this);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
    }

    e = f4;

}
FuzzerInjectionPoint(21);
for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(22);
    const v16 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(23);
    function f17(a18) {
FuzzerInjectionPoint(24);
        return a18;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    v16[Symbol.toPrimitive] = f17;
FuzzerInjectionPoint(27);
    new C8(v16);
FuzzerInjectionPoint(28);
}