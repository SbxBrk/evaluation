
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this?.constructor;
FuzzerInjectionPoint(4);
    try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    a3 >= a3;
FuzzerInjectionPoint(6);
    this.e = 35647n;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = new F1();
FuzzerInjectionPoint(9);
new F1();
FuzzerInjectionPoint(10);
new F1(F1);
FuzzerInjectionPoint(11);
const v10 = { ...v7 };
FuzzerInjectionPoint(12);
const v11 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(13);
const v12 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(14);
v12[7] = v12;
FuzzerInjectionPoint(15);
const v13 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(16);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(18);
        a18.toString = Array;
FuzzerInjectionPoint(19);
        const v21 = {

            [Symbol]() {
FuzzerInjectionPoint(21);
            },

        };
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
try { new C15(); } catch (e) {}
FuzzerInjectionPoint(26);
new C15(Array, v13);
FuzzerInjectionPoint(27);
new C15(v11, v12);