
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v5 = {

        ["5"]: "5",

        get a() {
FuzzerInjectionPoint(5);
            g = "h";
FuzzerInjectionPoint(6);
        },

        __proto__: "h",

        7: "5",

        h: "h",

    };
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
let v6 = f0();
FuzzerInjectionPoint(14);
class C7 {

    536870888;

    constructor(a9, a10) {

        for (let v11 = 0; v11 < 100; v11++) {
FuzzerInjectionPoint(18);
            f0();
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

    static {
FuzzerInjectionPoint(22);
        let v13 = this;
FuzzerInjectionPoint(23);
        v6 /= v6;
FuzzerInjectionPoint(24);
        ++v13;
FuzzerInjectionPoint(25);
        --v13;
FuzzerInjectionPoint(26);
    }

}

new C7(C7, C7);
FuzzerInjectionPoint(29);
new C7(v6);
FuzzerInjectionPoint(30);
new C7();

class C19 {

    static #b = f0;

}
FuzzerInjectionPoint(34);
new C19();
FuzzerInjectionPoint(35);
function f21() {
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
Date.UTC(-536870912);
FuzzerInjectionPoint(38);
const v28 = new Uint8ClampedArray();
FuzzerInjectionPoint(39);
const v29 = new Uint8ClampedArray();
FuzzerInjectionPoint(40);
new Int8Array();
FuzzerInjectionPoint(41);
const v33 = v29.findLastIndex(f21);

const t40 = "codePointAt";
FuzzerInjectionPoint(43);
t40[Uint8ClampedArray] = v28;

Date.parse(v33);