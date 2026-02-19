
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v6 = v3[809];
FuzzerInjectionPoint(4);
    ("toTimeString").substr(v6, v6);
FuzzerInjectionPoint(5);
    function f9(a10, a11) {
FuzzerInjectionPoint(6);
        const v12 = {};
FuzzerInjectionPoint(7);
        new BigInt64Array();
FuzzerInjectionPoint(8);
        try { Symbol.keyFor(__proto__); } catch (e) {}
FuzzerInjectionPoint(9);
        const v17 = Symbol.isConcatSpreadable;
FuzzerInjectionPoint(10);
        v17.description;
FuzzerInjectionPoint(11);
        Symbol.for();
FuzzerInjectionPoint(12);
        function f20() {
FuzzerInjectionPoint(13);
            return a11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f20.caller = f20;
FuzzerInjectionPoint(16);
        class C21 {

        }
FuzzerInjectionPoint(18);
        v12[v17] = v12;
FuzzerInjectionPoint(19);
        return Symbol;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f9();
FuzzerInjectionPoint(22);
    f9();
FuzzerInjectionPoint(23);
    f9();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
f4();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(28);
f4();