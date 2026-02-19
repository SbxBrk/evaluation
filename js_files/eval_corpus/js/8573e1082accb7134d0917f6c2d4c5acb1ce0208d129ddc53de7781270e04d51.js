
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f7(f7, f7, f0);
FuzzerInjectionPoint(9);
    const v15 = Symbol.iterator;
FuzzerInjectionPoint(10);
    const v17 = {

        [v15]() {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    const v18 = new Uint16Array();
FuzzerInjectionPoint(15);
    v18[Symbol] = 12;
FuzzerInjectionPoint(16);
    const v19 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(17);
    try { v19.reduceRight(f0, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(18);
    let {...v21} = f0;
FuzzerInjectionPoint(19);
    class C23 extends Date {

    }
FuzzerInjectionPoint(21);
    new C23(C23);
FuzzerInjectionPoint(22);
    return 12;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
f3();