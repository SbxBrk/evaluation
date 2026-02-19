
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v11 = {

        set h(a4) {
FuzzerInjectionPoint(4);
            function F5(a7, a8, a9) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                const v10 = {};
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C12 extends f0 {

    static toString(a14, a15, a16, a17) {
FuzzerInjectionPoint(13);
        for (const v19 in BigUint64Array) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
function f20() {
FuzzerInjectionPoint(18);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(19);
        ({})[1];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f21();
FuzzerInjectionPoint(22);
    f21();
FuzzerInjectionPoint(23);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f20();
FuzzerInjectionPoint(27);
f20();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(29);
f20();