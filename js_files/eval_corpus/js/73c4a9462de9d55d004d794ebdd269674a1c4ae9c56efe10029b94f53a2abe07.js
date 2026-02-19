
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 55000;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    let v3 = "n";
FuzzerInjectionPoint(5);
    v3[0];
FuzzerInjectionPoint(6);
    let v5;
FuzzerInjectionPoint(7);
    try { v5 = v3.link(); } catch (e) {}
FuzzerInjectionPoint(8);
    v5.italics();
FuzzerInjectionPoint(9);
    const v9 = {

        [v1](a8) {
FuzzerInjectionPoint(11);
            v3 &= v3;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v10 = [f0];
FuzzerInjectionPoint(17);
v10.unshift(f0);
FuzzerInjectionPoint(18);
const v13 = Date.constructor;
FuzzerInjectionPoint(19);
try { v13(v10); } catch (e) {}