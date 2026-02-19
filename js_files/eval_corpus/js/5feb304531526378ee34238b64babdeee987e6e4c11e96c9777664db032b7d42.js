
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = new Int8Array(256);
FuzzerInjectionPoint(3);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = new F5(Int8Array, f0, v4, v4);
FuzzerInjectionPoint(7);
    function f13() {
FuzzerInjectionPoint(8);
        const v21 = {

            ..."M",

            p(a15, a16) {
FuzzerInjectionPoint(11);
                return "M";
FuzzerInjectionPoint(12);
            },

            [256](a18, a19, a20) {
FuzzerInjectionPoint(14);
            },

            d: v11,

        };
FuzzerInjectionPoint(17);
        v4[255] &&= "p";
FuzzerInjectionPoint(18);
        return f13;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f13();
FuzzerInjectionPoint(21);
    f13();
FuzzerInjectionPoint(22);
    class C25 {

    }
FuzzerInjectionPoint(24);
    return a1;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0);
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0(f0);