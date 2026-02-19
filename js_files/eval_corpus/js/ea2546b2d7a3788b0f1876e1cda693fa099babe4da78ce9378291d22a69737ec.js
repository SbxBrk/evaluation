
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v11 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            return a6;
FuzzerInjectionPoint(5);
        },

        __proto__: "resizable",

        10: "resizable",

        f: -268435456,

        ..."resizable",

        [f0](a8, a9) {
FuzzerInjectionPoint(11);
            const v10 = %WasmStruct();
FuzzerInjectionPoint(12);
        },

        [f0]: -268435456,

        e: -6,

        b: "resizable",

    };
FuzzerInjectionPoint(17);
    return v11;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C12 extends f0 {

    b;

    static {
FuzzerInjectionPoint(22);
        f0();
FuzzerInjectionPoint(23);
        f0();
FuzzerInjectionPoint(24);
        %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
    }

    #g;

}
FuzzerInjectionPoint(28);
new C12();
FuzzerInjectionPoint(29);
const v19 = new Int8Array();
FuzzerInjectionPoint(30);
const v21 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(31);
const v22 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(32);
C12[v21] = v19;
FuzzerInjectionPoint(33);
f0[f0] = v22;
FuzzerInjectionPoint(34);
for (let v23 = 0; v23 < 100; v23++) {
FuzzerInjectionPoint(35);
    f0();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
Array();
FuzzerInjectionPoint(38);
class C27 {

}
FuzzerInjectionPoint(40);
new C27();