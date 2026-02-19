
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = { 68: f0, [f0]: "exec" };
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
function F6() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    function F8() {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    class C10 extends F8 {

    }
FuzzerInjectionPoint(13);
    const v11 = new C10();
FuzzerInjectionPoint(14);
    JSON.toJSON = v11;
FuzzerInjectionPoint(15);
    JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F6();