
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        set f(a2) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f0();
FuzzerInjectionPoint(9);
function F5(a7) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(12);
        const v12 = [55201,6];
FuzzerInjectionPoint(13);
        function F13(a15, a16, a17, a18) {
FuzzerInjectionPoint(14);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
            this.a = a15;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v19 = new F13();
FuzzerInjectionPoint(18);
        for (const v22 in ([v12,f0,v12,v19])[3]) {
FuzzerInjectionPoint(19);
            a7.hasOwnProperty(v22);
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        return v19;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f8(f8, a7, this);
FuzzerInjectionPoint(24);
    f8();
FuzzerInjectionPoint(25);
    %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(26);
    f8();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F5(v4);