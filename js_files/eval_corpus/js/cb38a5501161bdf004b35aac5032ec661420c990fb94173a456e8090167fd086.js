
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        __proto__: "h",

        o(a4, a5) {
FuzzerInjectionPoint(5);
            return -9223372036854775807;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v9.e = v9;
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
false && false;
FuzzerInjectionPoint(15);
false && false;
FuzzerInjectionPoint(16);
const v17 = new WeakMap();
FuzzerInjectionPoint(17);
v17.delete(v17);
FuzzerInjectionPoint(18);
-384.9288659112135 & -384.9288659112135;
FuzzerInjectionPoint(19);
NaN + NaN;
FuzzerInjectionPoint(20);
NaN >>> NaN;
FuzzerInjectionPoint(21);
class C26 {

    [15591];

    3 = NaN;

}
FuzzerInjectionPoint(25);
C26.prototype;
FuzzerInjectionPoint(26);
function f28() {
FuzzerInjectionPoint(27);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(28);
        new f0();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return f28;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f28();
FuzzerInjectionPoint(33);
const v32 = f28();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(35);
const v33 = v32();
FuzzerInjectionPoint(36);
v33();
FuzzerInjectionPoint(37);
v33();