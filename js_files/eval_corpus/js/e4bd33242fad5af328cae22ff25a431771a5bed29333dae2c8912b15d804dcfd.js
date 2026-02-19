
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(10);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(2);
FuzzerInjectionPoint(3);
new Float32Array(128);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
    const v15 = {

        get d() {
FuzzerInjectionPoint(10);
        },

        set h(a13) {
FuzzerInjectionPoint(12);
        },

        next() {
FuzzerInjectionPoint(14);
            return 128;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return 128;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f10[2033882362] = f10;
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
const v17 = f10();
FuzzerInjectionPoint(22);
f10();
FuzzerInjectionPoint(23);
function F19(a21) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v22 = new F19(v17);
FuzzerInjectionPoint(27);
class C23 {

}
FuzzerInjectionPoint(29);
C23.name;
FuzzerInjectionPoint(30);
const v25 = /\11/msgiy;
FuzzerInjectionPoint(31);
v25.C27 = v17;
FuzzerInjectionPoint(32);
with (v25) {
FuzzerInjectionPoint(33);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(34);
        try { C23["m"](); } catch (e) {}
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
([28537,5,-9007199254740990,-16,7,268435439,65535]).fill(v22);