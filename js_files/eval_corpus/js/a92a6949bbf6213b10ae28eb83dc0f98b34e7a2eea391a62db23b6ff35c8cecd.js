
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v2 = [405063.0795273804,-1.0320932454338697e+308,0.5823614495876835,-2.0];
FuzzerInjectionPoint(3);
v2[2] = v2;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = a4[16];
FuzzerInjectionPoint(6);
    a4[16] = a4;
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(11);
        this.e(v2);
FuzzerInjectionPoint(12);
        this.e(a9);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    }

    e = f3;

}
FuzzerInjectionPoint(17);
new C7(v1);
FuzzerInjectionPoint(18);
for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(19);
    const v15 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(20);
    v15[16] = Float64Array;
FuzzerInjectionPoint(21);
    new C7(v15);
FuzzerInjectionPoint(22);
}