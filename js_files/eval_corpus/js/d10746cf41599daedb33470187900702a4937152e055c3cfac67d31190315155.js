
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2105207577];
FuzzerInjectionPoint(2);
v2.pop();
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    return { b: WeakSet, ...a7 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f5();
FuzzerInjectionPoint(7);
f5(v9, v9);
FuzzerInjectionPoint(8);
let v11 = [2093289100,127,1034543053,256,1572481309,129,435449558,1197506727,292118752,-4294967296];
FuzzerInjectionPoint(9);
const v12 = [834442577,-256,-14,-2147483649,2147483649,-9223372036854775807,-133358295,1200890206];
FuzzerInjectionPoint(10);
v11 &&= v2;
FuzzerInjectionPoint(11);
for (let v18 = 0; v18 < 32; v18++) {
FuzzerInjectionPoint(12);
    v11["p" + v18] = v18;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
for (const v33 in "toTimeString") {
FuzzerInjectionPoint(15);
    function F34(a36, a37, a38) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        this.f = v33;
FuzzerInjectionPoint(18);
        this.b = 9;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new F34("toTimeString");
FuzzerInjectionPoint(21);
    new F34();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f42(a43, a44) {
FuzzerInjectionPoint(24);
    const v47 = {

        set g(a46) {
FuzzerInjectionPoint(26);
        },

        ...v2,

        [1886]: "undefined",

        ...v12,

    };
FuzzerInjectionPoint(31);
    class C50 {

        static #e;

        [2.220446049250313e-16];

        536870888 = C50;

    }
FuzzerInjectionPoint(36);
    const v51 = new C50();
FuzzerInjectionPoint(37);
    v51[536870888] = v51;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f42();
FuzzerInjectionPoint(40);
f42();
FuzzerInjectionPoint(41);
f42();