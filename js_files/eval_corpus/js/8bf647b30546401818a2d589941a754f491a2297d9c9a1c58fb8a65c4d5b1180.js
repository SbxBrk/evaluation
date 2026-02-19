
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("a").__proto__;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        const v13 = {

            ...a8,

            get f() {
FuzzerInjectionPoint(7);
                try { JSON.stringify(a9); } catch (e) {}
FuzzerInjectionPoint(8);
                return a4;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v13;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6(-15n, f6(-15n, a4, v1));
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = Symbol.toPrimitive;
FuzzerInjectionPoint(16);
v1[v17] = f2;
FuzzerInjectionPoint(17);
v1.toLocaleUpperCase(v17, Symbol, Symbol, v17);