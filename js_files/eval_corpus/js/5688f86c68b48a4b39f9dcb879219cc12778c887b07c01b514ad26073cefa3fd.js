
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v4 = Math.acosh("atan");
FuzzerInjectionPoint(3);
Math.floor("atan");
FuzzerInjectionPoint(4);
+"atan";
FuzzerInjectionPoint(5);
!-6;
FuzzerInjectionPoint(6);
new Map();
FuzzerInjectionPoint(7);
/(ab)/vgy;
FuzzerInjectionPoint(8);
/4b(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\10N\cA+/ugiy;
FuzzerInjectionPoint(9);
/5a\cA+/ugiy;
FuzzerInjectionPoint(10);
class C17 {

}
FuzzerInjectionPoint(12);
new C17();
FuzzerInjectionPoint(13);
function F19(a21, a22) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
F19.g = F19;
FuzzerInjectionPoint(17);
let v24 = 4;
FuzzerInjectionPoint(18);
const v27 = new Int32Array();
FuzzerInjectionPoint(19);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(20);
    const v32 = a30?.constructor;
FuzzerInjectionPoint(21);
    let v33;
FuzzerInjectionPoint(22);
    try { v33 = new v32(); } catch (e) {}
FuzzerInjectionPoint(23);
    for (let v34 = 0; v34 < 36; v34++) {
FuzzerInjectionPoint(24);
        let v35;
FuzzerInjectionPoint(25);
        try { v35 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(26);
        v35--;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    v24 = 9;
FuzzerInjectionPoint(29);
    v33.d = v33;
FuzzerInjectionPoint(30);
    const v40 = {

        [Set](a38, a39) {
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    return a30;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const t35 = f28(v24, f28);
FuzzerInjectionPoint(37);
t35(Set, 9);
FuzzerInjectionPoint(38);
const v43 = f28(v27, v27);
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f28);
FuzzerInjectionPoint(40);
f28(f28, v43);