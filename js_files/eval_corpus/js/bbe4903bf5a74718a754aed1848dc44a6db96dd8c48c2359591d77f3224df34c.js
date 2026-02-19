
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = undefined(undefined, undefined, undefined); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    with (/\11/msgiy) {
FuzzerInjectionPoint(5);
        var f = v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);