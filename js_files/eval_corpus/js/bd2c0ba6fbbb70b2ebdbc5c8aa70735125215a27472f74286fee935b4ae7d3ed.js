
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        toString(a2, a3) {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = f0();
FuzzerInjectionPoint(10);
([0,127,-4916615,1681156843,536870912,53158])[3];
FuzzerInjectionPoint(11);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(12);
    a9 <= a9;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f8(v5); } catch (e) {}
FuzzerInjectionPoint(16);
let v15 = 9007199254740991n;
FuzzerInjectionPoint(17);
v15--;