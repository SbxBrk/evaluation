
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        set b(a5) {
FuzzerInjectionPoint(4);
            super[a5] = this;
FuzzerInjectionPoint(5);
            for (let v6 = 0; v6 < 32; v6++) {
FuzzerInjectionPoint(6);
                a5["p" + v6] = v6;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

        b: 30899,

        ..."12",

        [2.220446049250313e-16]: 30899,

        f: 30899,

        __proto__: "12",

        2477465264: 30899,

        c: 2.220446049250313e-16,

    };
FuzzerInjectionPoint(17);
    v9[2477465264];
FuzzerInjectionPoint(18);
    return v9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v11 = f0();
FuzzerInjectionPoint(21);
const v12 = f0();
FuzzerInjectionPoint(22);
const v13 = f0();
FuzzerInjectionPoint(23);
/W5(a)\1/mugiy;
FuzzerInjectionPoint(24);
const v15 = /a.N(?:ab|cde)abc|def|ghi+/musy;
FuzzerInjectionPoint(25);
const v16 = /([^123]*)/vsgy;
FuzzerInjectionPoint(26);
const v18 = new Map();
FuzzerInjectionPoint(27);
[[v11,Map],v18,v12,f0];
FuzzerInjectionPoint(28);
[v15,v15,v13];
FuzzerInjectionPoint(29);
class C22 {

    valueOf(a24, a25, a26) {
FuzzerInjectionPoint(31);
        let v27 = this;
FuzzerInjectionPoint(32);
        v27 = a25;
FuzzerInjectionPoint(33);
        try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(34);
        Object.defineProperty(a24, 9, { get: f0, set: f0 });
FuzzerInjectionPoint(35);
    }

    static #o(a30, a31, a32) {
FuzzerInjectionPoint(37);
        return v16;
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
const v36 = new C22();
FuzzerInjectionPoint(41);
v36.valueOf(v36);