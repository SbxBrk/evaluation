
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    const v6 = new C5();
FuzzerInjectionPoint(7);
    v6.toJSON = v0;
FuzzerInjectionPoint(8);
    function f7(a8) {
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    JSON.parse(JSON.stringify({ 1289516400: v6 }), f7);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F1(F1, F1);