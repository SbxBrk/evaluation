
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [-1000000000.0,-3.0];
FuzzerInjectionPoint(3);
const v2 = [-3.980705760651178,1.7976931348623157e+308,-61632.29564243846,-394576.95800556464];
FuzzerInjectionPoint(4);
const v3 = [-0.0,158.30802393584077,-1.0];
FuzzerInjectionPoint(5);
class C4 {

    constructor(a6) {
FuzzerInjectionPoint(7);
        this[106] = a6;
FuzzerInjectionPoint(8);
        super.h ??= v0;
FuzzerInjectionPoint(9);
        v1 ?? this;
FuzzerInjectionPoint(10);
    }

    static [v0];

    static 65536;

    static 3 = v1;

    static {
FuzzerInjectionPoint(15);
        %VerifyType(v0);
FuzzerInjectionPoint(16);
        function f9() {
FuzzerInjectionPoint(17);
            return v0;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

    static [v3] = v3;

}
FuzzerInjectionPoint(22);
new C4();
FuzzerInjectionPoint(23);
new C4();
FuzzerInjectionPoint(24);
new C4(v1);
FuzzerInjectionPoint(25);
new Int32Array(5);
FuzzerInjectionPoint(26);
new Uint16Array(3646);
FuzzerInjectionPoint(27);
const v24 = new Int8Array(3407);
FuzzerInjectionPoint(28);
const v25 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(29);
class C27 {

}
FuzzerInjectionPoint(31);
const v28 = new C27();
FuzzerInjectionPoint(32);
const v29 = new C27();
FuzzerInjectionPoint(33);
const v30 = new C27();
FuzzerInjectionPoint(34);
function f31(a32, a33) {
FuzzerInjectionPoint(35);
    a33 ?? a33;
FuzzerInjectionPoint(36);
    a32[16] = a32;
FuzzerInjectionPoint(37);
    const v42 = {

        a: a33,

        f: a32,

        set e(a36) {
FuzzerInjectionPoint(41);
            let v37 = 0;
FuzzerInjectionPoint(42);
            v37 < 10;
FuzzerInjectionPoint(43);
            super.getOwnPropertyDescriptors(a33, C27, v24, a32, a33);
FuzzerInjectionPoint(44);
            v37++;
FuzzerInjectionPoint(45);
        },

        h: 4.0,

        [a32]: v29,

    };
FuzzerInjectionPoint(49);
    v42.f = v42;
FuzzerInjectionPoint(50);
    return v42;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f31(v28);
FuzzerInjectionPoint(53);
class C44 {

    constructor(a46, a47) {
FuzzerInjectionPoint(55);
        const v48 = this.e(v25);
FuzzerInjectionPoint(56);
        try { this.e(a46); } catch (e) {}
FuzzerInjectionPoint(57);
        f31(this);
FuzzerInjectionPoint(58);
        %OptimizeFunctionOnNextCall(f31);
FuzzerInjectionPoint(59);
        f31(this);
FuzzerInjectionPoint(60);
        v2[v48];
FuzzerInjectionPoint(61);
    }

    e = f31;

}
FuzzerInjectionPoint(64);
new C44(v30);
FuzzerInjectionPoint(65);
new C44();