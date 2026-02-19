
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array();
FuzzerInjectionPoint(3);
    v5[134] = v5;
FuzzerInjectionPoint(4);
    const v6 = [0.47449828759740453];
FuzzerInjectionPoint(5);
    const v7 = /abc?/musg;
FuzzerInjectionPoint(6);
    const v8 = /W/dsgi;
FuzzerInjectionPoint(7);
    function f9(a10, a11) {
FuzzerInjectionPoint(8);
        const v12 = { __proto__: v6 };
FuzzerInjectionPoint(9);
        eval(a1);
FuzzerInjectionPoint(10);
        return a1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9(v8);
FuzzerInjectionPoint(13);
    return f9(v7.__proto__);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v18 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(v18, v18, v18);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);