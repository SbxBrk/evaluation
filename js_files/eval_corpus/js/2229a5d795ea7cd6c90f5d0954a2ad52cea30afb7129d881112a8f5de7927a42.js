
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v14 = {

        ..."function",

        valueOf(a5) {
FuzzerInjectionPoint(5);
            function F6(a8, a9, a10) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            F6.toJSON = f2;
FuzzerInjectionPoint(9);
            const v11 = { d: F6 };
FuzzerInjectionPoint(10);
            JSON.stringify(v11);
FuzzerInjectionPoint(11);
            return v11;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v14[Symbol.toStringTag] = 1622;
FuzzerInjectionPoint(15);
    v14[7] = v14;
FuzzerInjectionPoint(16);
    return v14;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f2();
FuzzerInjectionPoint(19);
v17[Symbol.toStringTag] = 9007199254740990;
FuzzerInjectionPoint(20);
const v21 = Uint32Array.toString(v17, Uint32Array, Symbol, f2);
FuzzerInjectionPoint(21);
try { v21.codePointAt(v17); } catch (e) {}