
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #n(a5, a6) {
FuzzerInjectionPoint(3);
        const t2 = "WEb5";
FuzzerInjectionPoint(4);
        t2.length = a6;
FuzzerInjectionPoint(5);
        a5.e = "toTimeString";
FuzzerInjectionPoint(6);
        this[a5];
FuzzerInjectionPoint(7);
        this[14] = 14;
FuzzerInjectionPoint(8);
        let {"b":v8,"d":v9,"length":v10,...v11} = "toTimeString";
FuzzerInjectionPoint(9);
        const t8 = "toTimeString";
FuzzerInjectionPoint(10);
        t8.__proto__ = a6;
FuzzerInjectionPoint(11);
        return "toTimeString";
FuzzerInjectionPoint(12);
    }

    ["WEb5"];

    d;

    #c;

    [14] = "toTimeString";

    static c = 14;

}
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
const v13 = new C3();
FuzzerInjectionPoint(21);
const v14 = new C3();
FuzzerInjectionPoint(22);
const v15 = [6.513433148460251,1.161029249492853e+308,1000.0,-1000.0,4.555611691915989e+307,-2.220446049250313e-16];
FuzzerInjectionPoint(23);
const v16 = [2.2250738585072014e-308,0.4250075316631243,-5.181373098275184];
FuzzerInjectionPoint(24);
const v17 = [-997365.2849882689];
FuzzerInjectionPoint(25);
function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    try { a20.flatMap(C3); } catch (e) {}
FuzzerInjectionPoint(28);
    a23[14];
FuzzerInjectionPoint(29);
    this.c = a20;
FuzzerInjectionPoint(30);
    this.e = v17;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v26 = new F18(v16, v15, v15, v13);
FuzzerInjectionPoint(33);
new F18(v26, v15, v15, v14);
FuzzerInjectionPoint(34);
const v28 = new F18("WEb5", v15, v17, v14);
FuzzerInjectionPoint(35);
v28.b = v28;
FuzzerInjectionPoint(36);
const v29 = [2147483648,-227290375,8];
FuzzerInjectionPoint(37);
for (const v31 of "execution") {
FuzzerInjectionPoint(38);
    try { v31.toString(); } catch (e) {}
FuzzerInjectionPoint(39);
    v31[0] = v31;
FuzzerInjectionPoint(40);
    gc.b = gc;
FuzzerInjectionPoint(41);
    const t40 = "async";
FuzzerInjectionPoint(42);
    t40.h = "async";
FuzzerInjectionPoint(43);
    const v40 = {

        execution: "async",

        p(a37, a38) {
FuzzerInjectionPoint(46);
            const v39 = %WasmStruct();
FuzzerInjectionPoint(47);
            return v15;
FuzzerInjectionPoint(48);
        },

        3: F18,

        type: "minor",

    };
FuzzerInjectionPoint(52);
    gc(v40);
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v43 = this?.Number;
FuzzerInjectionPoint(55);
try { new v43(v26); } catch (e) {}
FuzzerInjectionPoint(56);
const v45 = this.console;
FuzzerInjectionPoint(57);
try { v45.log(); } catch (e) {}
FuzzerInjectionPoint(58);
const v47 = v45.profileEnd();
FuzzerInjectionPoint(59);
const v48 = v47 ?? v47;
FuzzerInjectionPoint(60);
v48 ?? v48;
FuzzerInjectionPoint(61);
const v50 = [v17,v48];
FuzzerInjectionPoint(62);
v50[1];
FuzzerInjectionPoint(63);
const v52 = [v26,v50,v29];
FuzzerInjectionPoint(64);
v52[2];
FuzzerInjectionPoint(65);
[[v14,this,v47,"toTimeString"],this,"toTimeString"];
FuzzerInjectionPoint(66);
const v57 = ([v28,v14,v47,v52,v15])?.forEach;
FuzzerInjectionPoint(67);
try { new v57(v16); } catch (e) {}
FuzzerInjectionPoint(68);
[C3,"toTimeString"];
FuzzerInjectionPoint(69);
const v60 = v45.context(v29);
FuzzerInjectionPoint(70);
try { v60.profile(v16); } catch (e) {}
FuzzerInjectionPoint(71);
const v62 = v60.profile(v60);
FuzzerInjectionPoint(72);
v62 ?? v62;