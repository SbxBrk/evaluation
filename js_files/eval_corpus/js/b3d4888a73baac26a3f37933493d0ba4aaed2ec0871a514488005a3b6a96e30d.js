
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F6() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C8 extends F6 {

        [Uint8ClampedArray] = 100;

    }
FuzzerInjectionPoint(8);
    const v9 = new C8();
FuzzerInjectionPoint(9);
    JSON.toJSON = v9;
FuzzerInjectionPoint(10);
    JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0();