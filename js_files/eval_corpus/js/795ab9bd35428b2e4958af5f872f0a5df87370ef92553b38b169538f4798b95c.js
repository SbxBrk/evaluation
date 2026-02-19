
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        const v7 = Symbol.dispose;
FuzzerInjectionPoint(4);
        const v9 = {

            value: this,

            [v7]() {
FuzzerInjectionPoint(7);
                return "object";
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
    }

    b;

}
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
function f13() {
FuzzerInjectionPoint(17);
    return "object";
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = [];
FuzzerInjectionPoint(20);
const v19 = [-1000000000.0,-3.0];
FuzzerInjectionPoint(21);
const v20 = [-3.980705760651178,1.7976931348623157e+308,-61632.29564243846,-394576.95800556464];
FuzzerInjectionPoint(22);
const v21 = [-0.0,158.30802393584077,-1.0];
FuzzerInjectionPoint(23);
class C22 {

    constructor(a24) {
FuzzerInjectionPoint(25);
        this[106] = a24;
FuzzerInjectionPoint(26);
        super.h ??= v18;
FuzzerInjectionPoint(27);
        v19 ?? this;
FuzzerInjectionPoint(28);
    }

    static [v18];

    static 65536;

    static 3 = v19;

    static {
FuzzerInjectionPoint(33);
        %VerifyType(v18);
FuzzerInjectionPoint(34);
        function f27() {
FuzzerInjectionPoint(35);
            return v18;
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
    }

    static [v21] = v21;

}
FuzzerInjectionPoint(40);
new C22();
FuzzerInjectionPoint(41);
new C22();
FuzzerInjectionPoint(42);
new C22(v19);
FuzzerInjectionPoint(43);
new Int32Array();
FuzzerInjectionPoint(44);
new Uint16Array();
FuzzerInjectionPoint(45);
const v42 = new Int8Array(3407);
FuzzerInjectionPoint(46);
const v43 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(47);
class C45 {

}
FuzzerInjectionPoint(49);
const v46 = new C45();
FuzzerInjectionPoint(50);
const v47 = new C45();
FuzzerInjectionPoint(51);
function f48(a49, a50) {
FuzzerInjectionPoint(52);
    a50 ?? a50;
FuzzerInjectionPoint(53);
    a49[16] = a49;
FuzzerInjectionPoint(54);
    const v59 = {

        a: a50,

        f: a49,

        set e(a53) {
FuzzerInjectionPoint(58);
            let v54 = 0;
FuzzerInjectionPoint(59);
            v54 < 10;
FuzzerInjectionPoint(60);
            super.getOwnPropertyDescriptors(a50, C45, v42, a49, a50);
FuzzerInjectionPoint(61);
            v54++;
FuzzerInjectionPoint(62);
        },

        h: 4.0,

        [a49]: "source",

    };
FuzzerInjectionPoint(66);
    v59.f = v59;
FuzzerInjectionPoint(67);
    return v59;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f48(v46);
FuzzerInjectionPoint(70);
class C61 {

    constructor(a63, a64) {
FuzzerInjectionPoint(72);
        const v65 = this.e(v43);
FuzzerInjectionPoint(73);
        try { this.e(a63); } catch (e) {}
FuzzerInjectionPoint(74);
        f48(this);
FuzzerInjectionPoint(75);
        %OptimizeFunctionOnNextCall(f48);
FuzzerInjectionPoint(76);
        f48(this);
FuzzerInjectionPoint(77);
        v20[v65];
FuzzerInjectionPoint(78);
    }

    e = f48;

}
FuzzerInjectionPoint(81);
new C61(v47);