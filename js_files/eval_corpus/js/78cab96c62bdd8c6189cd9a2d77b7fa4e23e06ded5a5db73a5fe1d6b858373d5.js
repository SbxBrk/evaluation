
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,-773.4788832526453,-734.2912103010619,-606.9553478437184,-5.0,Infinity,-1e-15,-339.9225471978515];
FuzzerInjectionPoint(2);
const v1 = [-1000000000000.0,-1000000.0,-1.4219258117165311e+308];
FuzzerInjectionPoint(3);
const v2 = [1.1634808424622476e+308,-3.0];
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    a4[2] = a4;
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        return 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    a4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
    const v16 = {

        toString(a13) {
FuzzerInjectionPoint(12);
            a13.toString(v0);
FuzzerInjectionPoint(13);
            for (const v15 of v2) {
FuzzerInjectionPoint(14);
                a13 *= v1;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return Symbol;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v16;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f3(v1);
FuzzerInjectionPoint(22);
f3(v0);
FuzzerInjectionPoint(23);
class C19 {

    constructor(a21, a22, a23, a24) {
FuzzerInjectionPoint(25);
        v17.toString(v17);
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
try { new C19(); } catch (e) {}