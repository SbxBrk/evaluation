
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v10 = {

        ...v0,

        h: v0,

        valueOf() {
FuzzerInjectionPoint(7);
            const t0 = "dNd";
FuzzerInjectionPoint(8);
            t0[2699094064] -= v0;
FuzzerInjectionPoint(9);
            let v7 = 1073741824 * 1073741824;
FuzzerInjectionPoint(10);
            Math.trunc(1073741824);
FuzzerInjectionPoint(11);
            v7++;
FuzzerInjectionPoint(12);
            return "dNd";
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = f1();
FuzzerInjectionPoint(18);
const v12 = f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
class C14 {

    a = v12;

    static #c;

}
FuzzerInjectionPoint(24);
new C14();
FuzzerInjectionPoint(25);
new C14();
FuzzerInjectionPoint(26);
new C14();
FuzzerInjectionPoint(27);
const v18 = [-Infinity,-1.0];
FuzzerInjectionPoint(28);
[0.6173674748384999,0.4843527456056588,0.4268048802033223,1.724877971600809e+308,-778701.8116784396];
FuzzerInjectionPoint(29);
[2.2250738585072014e-308,1e-15,1000000000000.0,-1.0];
FuzzerInjectionPoint(30);
for (let v21 = 0; v21 < 100; v21++) {
FuzzerInjectionPoint(31);
    f1();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v18[1];
FuzzerInjectionPoint(34);
v11 > v18[2];