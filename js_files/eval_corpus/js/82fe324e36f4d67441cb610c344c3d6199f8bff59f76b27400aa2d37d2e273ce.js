
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -15;
FuzzerInjectionPoint(4);
    this.b = -15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
const v6 = v5?.constructor;
FuzzerInjectionPoint(10);
try { new v6(); } catch (e) {}
FuzzerInjectionPoint(11);
class C11 extends F0 {

    #c = 2147483647;

    get b() {
FuzzerInjectionPoint(14);
        v5.length = 1;
FuzzerInjectionPoint(15);
        return 1;
FuzzerInjectionPoint(16);
    }

    p(a15, a16, a17) {
FuzzerInjectionPoint(18);
        super[2147483647];
FuzzerInjectionPoint(19);
        const v19 = [NaN,-1000.0,-2.2250738585072014e-308,1000.0,-2.2250738585072014e-308,Infinity,-1.0];
FuzzerInjectionPoint(20);
        [1.7976931348623157e+308,-766.5387814274134,-2.2250738585072014e-308,-2.0,-2.2250738585072014e-308,-4.499186738188412];
FuzzerInjectionPoint(21);
        [-5.0,-2.2250738585072014e-308,-190.72622968043754,1.1635001908506364e+308,568.8440727116513,-3.0,-852008.3839999612];
FuzzerInjectionPoint(22);
        let v22 = new WebAssembly.Global({ value: "f32", mutable: false }, 1000.0);
FuzzerInjectionPoint(23);
        return v19;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
const v23 = new C11();
FuzzerInjectionPoint(27);
const v24 = v23?.constructor;
FuzzerInjectionPoint(28);
try { new v24(); } catch (e) {}
FuzzerInjectionPoint(29);
new C11();
FuzzerInjectionPoint(30);
new C11();
FuzzerInjectionPoint(31);
257 | 257;
FuzzerInjectionPoint(32);
-4096 * -4096;
FuzzerInjectionPoint(33);
class C34 {

}
FuzzerInjectionPoint(35);
C34 ?? C34;
FuzzerInjectionPoint(36);
const v36 = new C34();
FuzzerInjectionPoint(37);
const v37 = v36.constructor;
FuzzerInjectionPoint(38);
const v38 = v37?.constructor;
FuzzerInjectionPoint(39);
try { new v38(-128508017); } catch (e) {}
FuzzerInjectionPoint(40);
const t39 = C34.constructor;
FuzzerInjectionPoint(41);
const v41 = new t39();
FuzzerInjectionPoint(42);
v41.e = v41;
FuzzerInjectionPoint(43);
const v42 = [];
FuzzerInjectionPoint(44);
function f43() {
FuzzerInjectionPoint(45);
    const v57 = {

        ...v42,

        ...v42,

        h: v42,

        e: 33992,

        ...v36,

        g: v37,

        h: v42,

        valueOf() {
FuzzerInjectionPoint(54);
            const v46 = ("268435439")[5];
FuzzerInjectionPoint(55);
            try { v46.small(); } catch (e) {}
FuzzerInjectionPoint(56);
            const t2 = "dNd";
FuzzerInjectionPoint(57);
            t2[2699094064] -= v42;
FuzzerInjectionPoint(58);
            try { Math.log(v46); } catch (e) {}
FuzzerInjectionPoint(59);
            try { Math.acos(Math); } catch (e) {}
FuzzerInjectionPoint(60);
            let v53 = 1073741824 * 1073741824;
FuzzerInjectionPoint(61);
            ~Math.trunc(1073741824);
FuzzerInjectionPoint(62);
            v53++;
FuzzerInjectionPoint(63);
            return "dNd";
FuzzerInjectionPoint(64);
        },

    };
FuzzerInjectionPoint(66);
    let v58;
FuzzerInjectionPoint(67);
    try { v58 = v57.valueOf(); } catch (e) {}
FuzzerInjectionPoint(68);
    try { v58.repeat(v58); } catch (e) {}
FuzzerInjectionPoint(69);
    const v60 = v57.valueOf();
FuzzerInjectionPoint(70);
    v60[1] = v60;
FuzzerInjectionPoint(71);
    v60[2] = v60;
FuzzerInjectionPoint(72);
    return v57;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
const v61 = f43();
FuzzerInjectionPoint(75);
v61.e = v61;
FuzzerInjectionPoint(76);
v61.b = v61;
FuzzerInjectionPoint(77);
const v63 = [0.6173674748384999,0.4843527456056588,0.4268048802033223,1.724877971600809e+308,-778701.8116784396];
FuzzerInjectionPoint(78);
v63[2] = v63;
FuzzerInjectionPoint(79);
for (let v64 = 0; v64 < 100; v64++) {
FuzzerInjectionPoint(80);
    const v65 = f43();
FuzzerInjectionPoint(81);
    try { v65.valueOf(); } catch (e) {}
FuzzerInjectionPoint(82);
    function F68(a70) {
FuzzerInjectionPoint(83);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(84);
        this(F68, F68);
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    try { F68(F68); } catch (e) {}
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
const v75 = {};
FuzzerInjectionPoint(89);
v75.h = v75;