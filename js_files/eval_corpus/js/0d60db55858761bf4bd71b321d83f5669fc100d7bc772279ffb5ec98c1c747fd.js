
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(5);
        this != this;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
class C11 extends C4 {

    [C4] = C4;

    ["a"] = "a";

    static 16;

    static #d;

    [C4];

}
FuzzerInjectionPoint(15);
const v12 = new C11();
FuzzerInjectionPoint(16);
const v22 = {

    ..."268435456",

    c: v12,

    ..."268435456",

    ..."a",

    h: "268435456",

    e: C4,

    68: C4,

    [C11]: "b",

    ["a"](a14, a15, a16, a17) {
FuzzerInjectionPoint(26);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    },

};
FuzzerInjectionPoint(30);
class C23 {

    static #valueOf(a25) {
FuzzerInjectionPoint(32);
        const v27 = {};
FuzzerInjectionPoint(33);
    }

}
FuzzerInjectionPoint(35);
[-207.33561035990272,[-16787,-1098236850]];
FuzzerInjectionPoint(36);
const v33 = new Int16Array(10);
FuzzerInjectionPoint(37);
const v36 = new Int8Array(1293);
FuzzerInjectionPoint(38);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(39);
    v33.valueOf = 10;
FuzzerInjectionPoint(40);
    try {
FuzzerInjectionPoint(41);
        v36.join("undefined");
FuzzerInjectionPoint(42);
    } catch(e40) {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
new C23();
FuzzerInjectionPoint(46);
new C23();
FuzzerInjectionPoint(47);
new C23();
FuzzerInjectionPoint(48);
class C44 extends C23 {

}
FuzzerInjectionPoint(50);
[-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(51);
new C44();
FuzzerInjectionPoint(52);
new C44();
FuzzerInjectionPoint(53);
let v50 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);