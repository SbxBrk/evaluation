
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v11 = {

        1024: a4,

        n(a6, a7) {
FuzzerInjectionPoint(5);
            return typeof a7 === "number";
FuzzerInjectionPoint(6);
        },

        ["oBMmL"]: a4,

        d: "f1",

        ..."oBMmL",

        ...a4,

        ...a4,

    };
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v12 = f3("number");
FuzzerInjectionPoint(16);
const v13 = f3("f1");
FuzzerInjectionPoint(17);
const v14 = f3("number");
FuzzerInjectionPoint(18);
v14[4] = v14;
FuzzerInjectionPoint(19);
class C15 {

    [f3] = v12;

    static #a = "number";

    o(a17, a18, a19, a20) {
FuzzerInjectionPoint(23);
        super[this];
FuzzerInjectionPoint(24);
        this[a19];
FuzzerInjectionPoint(25);
        super.e = "f1";
FuzzerInjectionPoint(26);
        return a19;
FuzzerInjectionPoint(27);
    }

    ["number"] = "number";

    15;

    #d = v13;

    ["f1"] = "oBMmL";

}
FuzzerInjectionPoint(33);
new C15();
FuzzerInjectionPoint(34);
const v24 = new C15();
FuzzerInjectionPoint(35);
v24[15];
FuzzerInjectionPoint(36);
new C15();
FuzzerInjectionPoint(37);
const v28 = /5na\nb\bc+/mdiy?.valueOf;
FuzzerInjectionPoint(38);
try { new v28(); } catch (e) {}
FuzzerInjectionPoint(39);
/sfyfoo(?<!bar)baz2(?<=)/mvy;
FuzzerInjectionPoint(40);
const v31 = /C8/sg;
FuzzerInjectionPoint(41);
v31.sticky = v31;
FuzzerInjectionPoint(42);
("p")[0];
FuzzerInjectionPoint(43);
("p").localeCompare(4294967295);
FuzzerInjectionPoint(44);
new BigInt64Array(638781084);