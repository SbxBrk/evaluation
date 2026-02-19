
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a?abc|def/mdvgy;
FuzzerInjectionPoint(2);
const v3 = new Uint32Array(27);
FuzzerInjectionPoint(3);
const v4 = v3.join(v0);
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = f6.constructor;
FuzzerInjectionPoint(9);
    v10(v4);
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(13);