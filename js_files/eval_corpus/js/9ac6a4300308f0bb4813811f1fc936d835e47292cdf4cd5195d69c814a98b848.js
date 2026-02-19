
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(16);
FuzzerInjectionPoint(2);
let v5 = -1.7976931348623157e+308;
FuzzerInjectionPoint(3);
v5--;
FuzzerInjectionPoint(4);
function f7(a8, a9) {
FuzzerInjectionPoint(5);
    try { a8(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v11 = [0.47449828759740453];
FuzzerInjectionPoint(7);
    function f12(a13, a14) {
FuzzerInjectionPoint(8);
        const v15 = a14 ?? a14;
FuzzerInjectionPoint(9);
        const v16 = {

            6: v15,

            [a9]: a8,

            2: v5,

            __proto__: v11,

            h: a8,

        };
FuzzerInjectionPoint(16);
        const v17 = v16.findLastIndex;
FuzzerInjectionPoint(17);
        try { v17(); } catch (e) {}
FuzzerInjectionPoint(18);
        const v20 = eval();
FuzzerInjectionPoint(19);
        v20 ?? v20;
FuzzerInjectionPoint(20);
        return a14;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v22 = f12();
FuzzerInjectionPoint(23);
    v22 ?? v22;
FuzzerInjectionPoint(24);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(25);
    return f12;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const t26 = f7(f7);
FuzzerInjectionPoint(28);
t26(1000, v2).lastIndexOf(v5);