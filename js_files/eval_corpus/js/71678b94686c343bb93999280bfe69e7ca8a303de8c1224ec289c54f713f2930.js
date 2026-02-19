
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(11);
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = v3.join(); } catch (e) {}
FuzzerInjectionPoint(4);
new BigUint64Array();
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    function f10(a11) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
        const v17 = f10 * 23588;
FuzzerInjectionPoint(10);
        const v18 = v17 ** v17;
FuzzerInjectionPoint(11);
        v18 + v18;
FuzzerInjectionPoint(12);
        a13?.[v4];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    try { f12(f12); } catch (e) {}
FuzzerInjectionPoint(15);
    f12();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
f9();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);