
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a{0}/udsi;
FuzzerInjectionPoint(2);
function F1(a3) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
%VerifyType(this);

gc();
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C10 extends f8 {

    static #c = -1716;

    static get a() {
FuzzerInjectionPoint(12);
        const v12 = %WasmArray();
FuzzerInjectionPoint(13);
        try {
FuzzerInjectionPoint(14);
            v0.#c = 0.08363194749400005;
FuzzerInjectionPoint(15);
        } catch(e13) {
FuzzerInjectionPoint(16);
            function f14() {
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            e13[Symbol];
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        v12.#c = F1;
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
[-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(24);
try {
FuzzerInjectionPoint(25);
const t0 = -7;
FuzzerInjectionPoint(26);
t0();
FuzzerInjectionPoint(27);
} catch (e) {}
FuzzerInjectionPoint(28);
Symbol.species;
FuzzerInjectionPoint(29);
for (const v23 in []) {
FuzzerInjectionPoint(30);
}