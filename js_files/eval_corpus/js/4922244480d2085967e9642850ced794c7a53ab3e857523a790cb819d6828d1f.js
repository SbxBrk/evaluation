
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Symbol.iterator;
FuzzerInjectionPoint(2);
v2.description;
FuzzerInjectionPoint(3);
const v6 = {

    [v2]() {
FuzzerInjectionPoint(5);
        const v5 = {};
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v6.a = v6;
FuzzerInjectionPoint(9);
class C7 {

    8;

}
FuzzerInjectionPoint(12);
const v8 = {};
FuzzerInjectionPoint(13);
Symbol();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(Symbol);
FuzzerInjectionPoint(15);
class C11 {

    static m(a13, a14) {
FuzzerInjectionPoint(17);
    }

    #d;

}
FuzzerInjectionPoint(20);
new WeakSet();
FuzzerInjectionPoint(21);
let v18;
FuzzerInjectionPoint(22);
try { v18 = Date.setUTCFullYear(970271.1057109847, Date, Date); } catch (e) {}
FuzzerInjectionPoint(23);
v18 >> v18;
FuzzerInjectionPoint(24);
class C20 {

    valueOf(a22, a23, a24, a25) {
FuzzerInjectionPoint(26);
        new Float32Array();
FuzzerInjectionPoint(27);
        let v29 = 0;
FuzzerInjectionPoint(28);
        v29 < 3;
FuzzerInjectionPoint(29);
        v29++;
FuzzerInjectionPoint(30);
        return a24;
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
C20.g;
FuzzerInjectionPoint(34);
new C20();
FuzzerInjectionPoint(35);
C20 ?? C20;
FuzzerInjectionPoint(36);
const v36 = new C20();
FuzzerInjectionPoint(37);
const v37 = v36.valueOf;
FuzzerInjectionPoint(38);
v37(970271.1057109847, C20);
FuzzerInjectionPoint(39);
v37(v36, -65536);
FuzzerInjectionPoint(40);
const v40 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(41);
const v41 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(42);
function f45(a46, a47, a48, a49) {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f45(v41, 1792893264, v41, v40);
FuzzerInjectionPoint(45);
const v51 = f45(v41, -1199707794, v40);
FuzzerInjectionPoint(46);
f45(v41, 1792893264, v41);
FuzzerInjectionPoint(47);
class C53 {

}
FuzzerInjectionPoint(49);
C53.g = C53;
FuzzerInjectionPoint(50);
for (let v55 = 0; v55 < 25; v55++) {
FuzzerInjectionPoint(51);
    for (let v56 = 0; v56 < 25; v56++) {
FuzzerInjectionPoint(52);
        v56 >>> v56;
FuzzerInjectionPoint(53);
        const v65 = {

            toString(a59, a60, a61, a62) {
FuzzerInjectionPoint(55);
                this === "object";
FuzzerInjectionPoint(56);
            },

        };
FuzzerInjectionPoint(58);
        try { v65.toString(v2, v2, v56, v65); } catch (e) {}
FuzzerInjectionPoint(59);
        v65.d = 7;
FuzzerInjectionPoint(60);
        const v67 = {};
FuzzerInjectionPoint(61);
        v67.h = v67;
FuzzerInjectionPoint(62);
        v67.d = 7;
FuzzerInjectionPoint(63);
        v67.c = v56;
FuzzerInjectionPoint(64);
        const v68 = {};
FuzzerInjectionPoint(65);
        v68.d = 7;
FuzzerInjectionPoint(66);
        v68.c = v56;
FuzzerInjectionPoint(67);
        v68.e = v55;
FuzzerInjectionPoint(68);
        const v69 = {};
FuzzerInjectionPoint(69);
        v69.e = v69;
FuzzerInjectionPoint(70);
        v69.d = 7;
FuzzerInjectionPoint(71);
        v69.c = v56;
FuzzerInjectionPoint(72);
        v69.e = Math;
FuzzerInjectionPoint(73);
        const t72 = "p";
FuzzerInjectionPoint(74);
        t72[0] = "p";
FuzzerInjectionPoint(75);
        Math[v51 + v56] = v56;
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
~C53;