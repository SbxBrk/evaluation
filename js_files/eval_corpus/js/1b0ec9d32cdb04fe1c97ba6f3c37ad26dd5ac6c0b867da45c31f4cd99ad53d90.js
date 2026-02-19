
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        eval(a2);
FuzzerInjectionPoint(4);
        const v9 = new Int8Array();
FuzzerInjectionPoint(5);
        v9 == a5;
FuzzerInjectionPoint(6);
        const v13 = {

            set e(a12) {
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        try { v13.reduce(-4294967295, f3); } catch (e) {}
FuzzerInjectionPoint(11);
        return a2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    class C15 {

    }
FuzzerInjectionPoint(15);
    const v16 = f3(C15);
FuzzerInjectionPoint(16);
    const v21 = {

        [-4294967295](a18) {
FuzzerInjectionPoint(18);
        },

        set g(a20) {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v21[65536] = a2;
FuzzerInjectionPoint(23);
    return v16;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1(f1());
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();