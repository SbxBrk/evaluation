
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static [1.5554632819502635e+308] = 1.5554632819502635e+308;

    static #b;

}
FuzzerInjectionPoint(5);
new Float32Array();
FuzzerInjectionPoint(6);
122 >> 122;
FuzzerInjectionPoint(7);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(8);
function f13(a14, a15) {
FuzzerInjectionPoint(9);
    a15 ?? a15;
FuzzerInjectionPoint(10);
    return {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f13.h = f13;
FuzzerInjectionPoint(13);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(14);
    return {};
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f18(C3);
FuzzerInjectionPoint(17);
const v26 = [];
FuzzerInjectionPoint(18);
function f27() {
FuzzerInjectionPoint(19);
    const v31 = {

        a: BigInt64Array,

        [v26]: 3.0,

        h: 9007199254740991,

        ...C3,

        __proto__: v26,

        valueOf() {
FuzzerInjectionPoint(26);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(27);
            const t1 = "dNd";
FuzzerInjectionPoint(28);
            t1[2699094064] -= v26;
FuzzerInjectionPoint(29);
            return this;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    const v32 = v31.valueOf(v31, v31, 64, v31, v31);
FuzzerInjectionPoint(33);
    try { v32.entries(); } catch (e) {}
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
try { f27.__defineSetter__(); } catch (e) {}
FuzzerInjectionPoint(36);
for (let v35 = 0; v35 < 100; v35++) {
FuzzerInjectionPoint(37);
    f27();
FuzzerInjectionPoint(38);
}