
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1 ?? C1;
FuzzerInjectionPoint(4);
const v3 = new C1();
FuzzerInjectionPoint(5);
const v4 = v3.constructor;
FuzzerInjectionPoint(6);
const t4 = C1.constructor;
FuzzerInjectionPoint(7);
new t4();
FuzzerInjectionPoint(8);
const v7 = [];
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    const v20 = {

        ...v7,

        ...v7,

        h: v7,

        e: 33992,

        ...v3,

        g: v4,

        h: v7,

        valueOf() {
FuzzerInjectionPoint(19);
            ("268435439")[5];
FuzzerInjectionPoint(20);
            const t0 = "dNd";
FuzzerInjectionPoint(21);
            t0[2699094064] -= v7;
FuzzerInjectionPoint(22);
            try { Math.acos(Math); } catch (e) {}
FuzzerInjectionPoint(23);
            let v16 = 1073741824 * 1073741824;
FuzzerInjectionPoint(24);
            ~Math.trunc(1073741824);
FuzzerInjectionPoint(25);
            v16++;
FuzzerInjectionPoint(26);
            return "dNd";
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    try { v20.valueOf(); } catch (e) {}
FuzzerInjectionPoint(30);
    const v22 = v20.valueOf();
FuzzerInjectionPoint(31);
    v22[2] = v22;
FuzzerInjectionPoint(32);
    return v20;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v23 = f8();
FuzzerInjectionPoint(35);
v23.b = v23;
FuzzerInjectionPoint(36);
const v25 = [0.6173674748384999,0.4843527456056588,0.4268048802033223,1.724877971600809e+308,-778701.8116784396];
FuzzerInjectionPoint(37);
v25[2] = v25;
FuzzerInjectionPoint(38);
for (let v26 = 0; v26 < 100; v26++) {
FuzzerInjectionPoint(39);
    f8();
FuzzerInjectionPoint(40);
    function F29(a31) {
FuzzerInjectionPoint(41);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
        this(F29, F29);
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    try { F29(F29); } catch (e) {}
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v36 = {};