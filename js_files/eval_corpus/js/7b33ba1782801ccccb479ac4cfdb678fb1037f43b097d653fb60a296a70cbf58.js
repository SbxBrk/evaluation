
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(a+b)/sgy;
FuzzerInjectionPoint(2);
const v1 = /\1111(?:(?=a))a\1\P{sc=Greek}a\Wa\nxyz{1,32}/giy;
FuzzerInjectionPoint(3);
const v2 = /(?:a+)?/mdvsgiy;
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v5 = a4.flags;
FuzzerInjectionPoint(6);
    const t5 = ({ __proto__: v0 }).constructor;
FuzzerInjectionPoint(7);
    return t5(v1, v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f3(v2); } catch (e) {}
FuzzerInjectionPoint(10);