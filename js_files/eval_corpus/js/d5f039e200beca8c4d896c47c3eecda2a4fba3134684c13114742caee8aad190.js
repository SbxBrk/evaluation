
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = {

        get a() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v4 = f0(f0);
FuzzerInjectionPoint(10);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(11);
    function f9(a10, a11) {
FuzzerInjectionPoint(12);
        return a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v12 = [55201,6];
FuzzerInjectionPoint(15);
    function F13(a15, a16, a17, a18) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        this.a = a15;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v19 = new F13(f9, f0, f5, a7);
FuzzerInjectionPoint(20);
    for (const v22 in ([v12,f9,v12,v19])[3]) {
FuzzerInjectionPoint(21);
        v4.hasOwnProperty(v22);
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return a7;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f5(f5, v4, v4);
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(28);
f5();