
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v2 = -19990;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v9 = {

        get a() {
FuzzerInjectionPoint(6);
            return ++v2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f4(v2, f4);
FuzzerInjectionPoint(12);
const v11 = f4(v2, v10);
FuzzerInjectionPoint(13);
const v12 = f4(-15, f4);
FuzzerInjectionPoint(14);
const v14 = new WeakMap();
FuzzerInjectionPoint(15);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(16);
    const v20 = {

        get b() {
FuzzerInjectionPoint(18);
            return f4;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    return 268435456;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f15(v11, v14, WeakMap);
FuzzerInjectionPoint(24);
const v22 = f15(v14, v11);
FuzzerInjectionPoint(25);
let v23 = f15(v11, v10, v11);
FuzzerInjectionPoint(26);
const v29 = {

    ["-2057276655"](a27) {
FuzzerInjectionPoint(28);
        ({"b":v23,"c":a27,} = this);
FuzzerInjectionPoint(29);
        f15(v2, 268435456, v22);
FuzzerInjectionPoint(30);
        super.c = v0;
FuzzerInjectionPoint(31);
    },

};
FuzzerInjectionPoint(33);
let v30 = -833853.8552335439;
FuzzerInjectionPoint(34);
const v34 = new Int8Array(1728);
FuzzerInjectionPoint(35);
v34.fill();
FuzzerInjectionPoint(36);
v30 = -5.725259448220661;
FuzzerInjectionPoint(37);
[-1000.0,1.0];
FuzzerInjectionPoint(38);
[0.3801603643597472,-226477.82509530673,2.0,-1000000.0,-3.0,1000000.0,1e-15,-4.0,0.7097221594991014];
FuzzerInjectionPoint(39);
[270537.99640706857,1000000000.0,0.22578927804030657,0.0017871609865826033,-1000000.0];
FuzzerInjectionPoint(40);
try { v12(v10, WeakMap, ...v0, ...v29, ..."bind", v29); } catch (e) {}
FuzzerInjectionPoint(41);
/gpy7QS?/udgiy;