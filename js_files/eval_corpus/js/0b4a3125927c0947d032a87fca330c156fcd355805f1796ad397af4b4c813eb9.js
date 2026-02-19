
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        ..."-971541597",

        get f() {
FuzzerInjectionPoint(5);
        },

        ..."-971541597",

        c: "-971541597",

        g: -998670.1038658428,

    };
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v5 = f0();
FuzzerInjectionPoint(13);
const v6 = f0();
FuzzerInjectionPoint(14);
class C7 {

    #a;

}
FuzzerInjectionPoint(17);
const v8 = new C7();
FuzzerInjectionPoint(18);
class C9 {

    static set h(a11) {
FuzzerInjectionPoint(20);
    }

    static 2597613627 = C7;

    static [v8] = v8;

    f;

    static 1073741823;

}
FuzzerInjectionPoint(26);
const v12 = new C9();
FuzzerInjectionPoint(27);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(28);
    C9["p" + v13] = v13;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new f0();
FuzzerInjectionPoint(31);
let v17 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(32);
C9[v5] = v12;
FuzzerInjectionPoint(33);
v6[Symbol.match];