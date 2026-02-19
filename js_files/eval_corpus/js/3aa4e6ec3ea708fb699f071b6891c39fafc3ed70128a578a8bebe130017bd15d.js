
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f2();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return 5.810937265033386;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return {};
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
let v9 = f7();
FuzzerInjectionPoint(11);
const v10 = [-865879.4747004735];
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    const v14 = v13.at();
FuzzerInjectionPoint(15);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(16);
        const v16 = v13[v15];
FuzzerInjectionPoint(17);
        v9--;
FuzzerInjectionPoint(18);
        [v16];
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    function f20(a21) {
FuzzerInjectionPoint(21);
        const v25 = {

            a: -128,

            a: -163530867,

            ...v10,

            get f() {
FuzzerInjectionPoint(26);
            },

            set a(a24) {
FuzzerInjectionPoint(28);
                super[a24] = this;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        v25[0] = v25;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v26 = f20();
FuzzerInjectionPoint(34);
    try { new Symbol(v26, f11, v14); } catch (e) {}
FuzzerInjectionPoint(35);
    const v31 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(36);
    v31[0] = v31;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f11(2.0, f6, f6);
FuzzerInjectionPoint(39);
f11();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(41);
f11();